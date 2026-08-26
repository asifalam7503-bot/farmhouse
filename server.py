import os
import json
from flask import Flask, request, jsonify, send_from_directory
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, ServerSelectionTimeoutError
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__, static_folder=".")

MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017/farmestate")
DB_NAME = os.getenv("DB_NAME", "farmestate")
PORT = int(os.getenv("PORT", 5500))

# Initialize MongoDB Client
client = None
db = None

def get_db():
    global client, db
    try:
        if client is None:
            client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=2500)
            # Test connection
            client.admin.command('ping')
            db = client[DB_NAME]
        else:
            client.admin.command('ping')
        return db
    except (ConnectionFailure, ServerSelectionTimeoutError, Exception) as e:
        client = None
        db = None
        return None

# ============================
# Static Files Routes
# ============================

@app.route("/")
def serve_index():
    return send_from_directory(".", "index.html")

@app.route("/<path:path>")
def serve_static(path):
    if os.path.exists(path):
        return send_from_directory(".", path)
    return jsonify({"error": "Not Found"}), 404

# ============================
# API Routes
# ============================

@app.route("/api/status", methods=["GET"])
def check_status():
    database = get_db()
    if database is not None:
        return jsonify({
            "status": "connected",
            "mongodb": True,
            "database": DB_NAME,
            "uri": MONGODB_URI.split("@")[-1] if "@" in MONGODB_URI else MONGODB_URI
        })
    else:
        return jsonify({
            "status": "disconnected",
            "mongodb": False,
            "message": "Could not connect to MongoDB server. Falling back to local mode."
        }), 200

# ----------------------------
# Transactions
# ----------------------------

@app.route("/api/transactions", methods=["GET"])
def get_transactions():
    database = get_db()
    if database is None:
        return jsonify({"error": "MongoDB not connected", "fallback": True}), 503

    try:
        txs = list(database.transactions.find({}, {"_id": 0}))
        return jsonify(txs)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/transactions", methods=["POST"])
def add_transaction():
    database = get_db()
    if database is None:
        return jsonify({"error": "MongoDB not connected"}), 503

    try:
        data = request.json
        if not data or "id" not in data:
            return jsonify({"error": "Invalid transaction payload"}), 400

        database.transactions.replace_one({"id": data["id"]}, data, upsert=True)
        return jsonify({"success": True, "transaction": data})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/transactions/<tx_id>", methods=["DELETE"])
def delete_transaction(tx_id):
    database = get_db()
    if database is None:
        return jsonify({"error": "MongoDB not connected"}), 503

    try:
        result = database.transactions.delete_one({"id": tx_id})
        return jsonify({"success": True, "deletedCount": result.deleted_count})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ----------------------------
# Liabilities
# ----------------------------

@app.route("/api/liabilities", methods=["GET"])
def get_liabilities():
    database = get_db()
    if database is None:
        return jsonify({"error": "MongoDB not connected", "fallback": True}), 503

    try:
        lbs = list(database.liabilities.find({}, {"_id": 0}))
        return jsonify(lbs)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/liabilities", methods=["POST"])
def add_liability():
    database = get_db()
    if database is None:
        return jsonify({"error": "MongoDB not connected"}), 503

    try:
        data = request.json
        if not data or "id" not in data:
            return jsonify({"error": "Invalid liability payload"}), 400

        database.liabilities.replace_one({"id": data["id"]}, data, upsert=True)
        return jsonify({"success": True, "liability": data})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/liabilities/<lb_id>", methods=["PUT"])
def update_liability(lb_id):
    database = get_db()
    if database is None:
        return jsonify({"error": "MongoDB not connected"}), 503

    try:
        data = request.json
        database.liabilities.update_one({"id": lb_id}, {"$set": data})
        return jsonify({"success": True})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/liabilities/<lb_id>", methods=["DELETE"])
def delete_liability(lb_id):
    database = get_db()
    if database is None:
        return jsonify({"error": "MongoDB not connected"}), 503

    try:
        result = database.liabilities.delete_one({"id": lb_id})
        return jsonify({"success": True, "deletedCount": result.deleted_count})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ----------------------------
# Bulk Sync / Import
# ----------------------------

@app.route("/api/sync/bulk", methods=["POST"])
def bulk_sync():
    database = get_db()
    if database is None:
        return jsonify({"error": "MongoDB not connected"}), 503

    try:
        data = request.json or {}
        txs = data.get("transactions", [])
        lbs = data.get("liabilities", [])

        if txs:
            database.transactions.delete_many({})
            database.transactions.insert_many(txs)

        if lbs:
            database.liabilities.delete_many({})
            database.liabilities.insert_many(lbs)

        return jsonify({
            "success": True,
            "syncedTransactions": len(txs),
            "syncedLiabilities": len(lbs)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    print(f"==================================================")
    print(f" FarmEstate Server Running at: http://localhost:{PORT}/")
    print(f" MongoDB Target: {MONGODB_URI}")
    print(f"==================================================")
    app.run(host="0.0.0.0", port=PORT, debug=False)
