/**
 * FarmEstate Ledger - Core Application Logic & State Engine
 */

(function () {
  'use strict';

  // Module Configuration with Presets
  const MODULES_CONFIG = {
    poultry: {
      title: 'Poultry',
      subtitle: 'Manage your poultry operations month-wise or see Overall.',
      formSubtitle: 'Input logs for poultry.',
      defaultUnit: 'heads',
      presets: [
        'Select poultry item',
        'Broiler Chicks Purchase',
        'Layer Chicks Purchase',
        'Poultry Feed & Mash',
        'Medicines & Vaccines',
        'Bedding / Rice Husk',
        'Live Broiler Sales',
        'Egg Sales (Crates)',
        'Culled Birds Sale',
        'Poultry Manure Sale',
        'Farm Labor Wages',
        'Equipment & Drinkers',
        'Custom Item'
      ]
    },
    fishery: {
      title: 'Fishery',
      subtitle: 'Manage your fishery operations month-wise or see Overall.',
      formSubtitle: 'Input logs for fishery.',
      defaultUnit: 'kg',
      presets: [
        'Select fishery item',
        'Fingerlings / Fish Seed',
        'Fish Pellets & Feed',
        'Pond Lime & Water Treatment',
        'Harvested Fish Sales (Rohu/Katla)',
        'Catfish / Pangasius Sale',
        'Aeration & Netting Expenses',
        'Pond Deepening & Labor',
        'Custom Item'
      ]
    },
    goatery: {
      title: 'Goatery',
      subtitle: 'Manage your goatery operations month-wise or see Overall.',
      formSubtitle: 'Input logs for goatery.',
      defaultUnit: 'heads',
      presets: [
        'Select goatery item',
        'Breeding Does / Bucks Purchase',
        'Green & Dry Fodder',
        'Mineral Mixture & Concentrate',
        'Deworming & Vaccination',
        'Live Goat Sale (Eid / Meat)',
        'Goat Milk Sales',
        'Goat Manure Sale',
        'Fencing & Shed Labor',
        'Custom Item'
      ]
    },
    dairy: {
      title: 'Dairy',
      subtitle: 'Manage your dairy operations month-wise or see Overall.',
      formSubtitle: 'Input logs for dairy.',
      defaultUnit: 'liters',
      presets: [
        'Select dairy item',
        'Milch Cow / Buffalo Purchase',
        'Daily Milk Sales to Dairy',
        'Direct Milk Sales (Retail)',
        'Green Fodder & Corn Silage',
        'Cattle Feed & Oil Cakes',
        'Veterinary & AI Insemination',
        'Milking Can / Machine Service',
        'Cow Dung / Organic Manure Sale',
        'Dairy Labor Wages',
        'Custom Item'
      ]
    },
    agriculture: {
      title: 'Agriculture',
      subtitle: 'Manage your crop and farming operations month-wise or see Overall.',
      formSubtitle: 'Input logs for agriculture.',
      defaultUnit: 'kg',
      presets: [
        'Select agriculture item',
        'Hybrid Seeds & Seedlings',
        'Organic & Chemical Fertilizer',
        'Pesticides & Fungicides',
        'Crop Harvest Sales (Wheat/Paddy/Veg)',
        'Tractor Tilling & Fuel',
        'Drip Irrigation & Piping',
        'Harvesting & Sowing Labor',
        'Custom Item'
      ]
    },
    miscellaneous: {
      title: 'Miscellaneous',
      subtitle: 'Manage miscellaneous farm expenditures and sundry income.',
      formSubtitle: 'Input logs for miscellaneous items.',
      defaultUnit: 'units',
      presets: [
        'Select miscellaneous item',
        'Electricity / Solar Power Bill',
        'Diesel & Generator Fuel',
        'Farm Security & Watchman',
        'Transport & Freight Charges',
        'Packing Crates & Bags',
        'Sundry Sales',
        'Custom Item'
      ]
    },
    repairs: {
      title: 'Repairing Work',
      subtitle: 'Track farm maintenance, machinery service, and infrastructure repairs.',
      formSubtitle: 'Input logs for repairs.',
      defaultUnit: 'jobs',
      presets: [
        'Select repair item',
        'Farm Shed & Roof Repairs',
        'Submersible Borewell Pump Repair',
        'Electrical Wiring & Inverter Fix',
        'Boundary Fence & Gate Welding',
        'Tractor & Trolley Maintenance',
        'Water Pipeline Leakage Repair',
        'Hand Tools & Hardware',
        'Custom Item'
      ]
    }
  };

  // Initial Sample Data for instant demonstration
  const INITIAL_TRANSACTIONS = [
    {
      id: 'tx-1',
      date: '2026-08-05',
      category: 'poultry',
      title: 'Poultry Feed & Mash',
      type: 'Expense',
      amount: 14500,
      quantity: '500',
      unit: 'kg',
      notes: 'Monthly feed delivery batch #204'
    },
    {
      id: 'tx-2',
      date: '2026-08-12',
      category: 'poultry',
      title: 'Egg Sales (Crates)',
      type: 'Income',
      amount: 32400,
      quantity: '180',
      unit: 'crates',
      notes: 'Wholesale delivery to city market'
    },
    {
      id: 'tx-3',
      date: '2026-08-14',
      category: 'dairy',
      title: 'Daily Milk Sales to Dairy',
      type: 'Income',
      amount: 46800,
      quantity: '1200',
      unit: 'liters',
      notes: 'Fortnight billing payout'
    },
    {
      id: 'tx-4',
      date: '2026-08-15',
      category: 'dairy',
      title: 'Cattle Feed & Oil Cakes',
      type: 'Expense',
      amount: 18200,
      quantity: '20',
      unit: 'bags',
      notes: 'High protein mix for lactating cows'
    },
    {
      id: 'tx-5',
      date: '2026-08-18',
      category: 'fishery',
      title: 'Fish Pellets & Feed',
      type: 'Expense',
      amount: 8500,
      quantity: '300',
      unit: 'kg',
      notes: 'Floating feed 4mm'
    },
    {
      id: 'tx-6',
      date: '2026-08-20',
      category: 'agriculture',
      title: 'Crop Harvest Sales (Wheat/Paddy/Veg)',
      type: 'Income',
      amount: 62000,
      quantity: '25',
      unit: 'quintals',
      notes: 'Summer harvest mandee lot'
    },
    {
      id: 'tx-7',
      date: '2026-08-22',
      category: 'repairs',
      title: 'Submersible Borewell Pump Repair',
      type: 'Expense',
      amount: 5400,
      quantity: '1',
      unit: 'job',
      notes: 'Rewinding motor and new capacitor'
    }
  ];

  const INITIAL_LIABILITIES = [
    {
      id: 'lb-1',
      party: 'Kisan Feed & Agro Center',
      amount: 25000,
      category: 'Feed & Supply',
      dueDate: '2026-08-30',
      status: 'Pending',
      notes: 'Invoice #8492 - Remaining credit bill'
    },
    {
      id: 'lb-2',
      party: 'Solar Pump Financing Installment',
      amount: 12500,
      category: 'Bank Loan / Credit',
      dueDate: '2026-09-05',
      status: 'Pending',
      notes: 'Monthly EMI #14/36'
    },
    {
      id: 'lb-3',
      party: 'Tractor Repair Workshop',
      amount: 8000,
      category: 'Equipment / Repair',
      dueDate: '2026-08-10',
      status: 'Settled',
      notes: 'Paid via UPI on 10th Aug'
    }
  ];

  // MongoDB Backend API Service
  const api = {
    async checkStatus() {
      try {
        const res = await fetch('/api/status');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return await res.json();
      } catch (e) {
        return { status: 'disconnected', mongodb: false };
      }
    },
    async fetchTransactions() {
      try {
        const res = await fetch('/api/transactions');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return await res.json();
      } catch (e) {
        return null;
      }
    },
    async saveTransaction(tx) {
      try {
        const res = await fetch('/api/transactions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(tx)
        });
        return res.ok;
      } catch (e) {
        return false;
      }
    },
    async deleteTransaction(id) {
      try {
        const res = await fetch(`/api/transactions/${id}`, { method: 'DELETE' });
        return res.ok;
      } catch (e) {
        return false;
      }
    },
    async fetchLiabilities() {
      try {
        const res = await fetch('/api/liabilities');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return await res.json();
      } catch (e) {
        return null;
      }
    },
    async saveLiability(lb) {
      try {
        const res = await fetch('/api/liabilities', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(lb)
        });
        return res.ok;
      } catch (e) {
        return false;
      }
    },
    async updateLiability(id, patch) {
      try {
        const res = await fetch(`/api/liabilities/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(patch)
        });
        return res.ok;
      } catch (e) {
        return false;
      }
    },
    async deleteLiability(id) {
      try {
        const res = await fetch(`/api/liabilities/${id}`, { method: 'DELETE' });
        return res.ok;
      } catch (e) {
        return false;
      }
    },
    async bulkSync(transactions, liabilities) {
      try {
        const res = await fetch('/api/sync/bulk', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ transactions, liabilities })
        });
        return res.ok;
      } catch (e) {
        return false;
      }
    }
  };

  // Application State
  const state = {
    transactions: JSON.parse(localStorage.getItem('farmestate_txs')) || INITIAL_TRANSACTIONS,
    liabilities: JSON.parse(localStorage.getItem('farmestate_lbs')) || INITIAL_LIABILITIES,
    currentModule: 'overview',
    currentMonth: '2026-08',
    isSidebarCollapsed: false,
    isMongoConnected: false
  };

  // Update DB connection status in topbar
  function updateDbStatusIndicator(isOnline, infoText) {
    const dot = document.getElementById('dbStatusDot');
    const text = document.getElementById('dbStatusText');
    const pill = document.getElementById('dbStatusPill');
    if (!dot || !text) return;

    if (isOnline) {
      dot.className = 'db-status-dot online';
      text.textContent = 'MongoDB Online';
      if (pill) pill.title = infoText || 'Connected to MongoDB database';
    } else {
      dot.className = 'db-status-dot offline';
      text.textContent = 'LocalStorage Mode';
      if (pill) pill.title = infoText || 'MongoDB offline - changes saved in local browser storage';
    }
  }

  // DOM Elements Cache
  let elements = {};

  function initDOMElements() {
    elements = {
      sidebar: document.getElementById('sidebar'),
      sidebarToggle: document.getElementById('sidebarToggle'),
      navItems: document.querySelectorAll('.nav-item'),
      globalMonthFilter: document.getElementById('globalMonthFilter'),
      viewOverview: document.getElementById('view-overview'),
      viewModule: document.getElementById('view-module'),
      viewLiability: document.getElementById('view-liability'),
      viewProfitLoss: document.getElementById('view-profit-loss'),
      overviewNetProfit: document.getElementById('overviewNetProfit'),
      overviewTotalIncome: document.getElementById('overviewTotalIncome'),
      overviewTotalExpense: document.getElementById('overviewTotalExpense'),
      overviewDueActive: document.getElementById('overviewDueActive'),
      overviewActivityLogTitle: document.getElementById('overviewActivityLogTitle'),
      overviewActivityLogContent: document.getElementById('overviewActivityLogContent'),
      overviewSearchInput: document.getElementById('overviewSearchInput'),
      moduleTitle: document.getElementById('moduleTitle'),
      moduleSubtitle: document.getElementById('moduleSubtitle'),
      moduleNetStanding: document.getElementById('moduleNetStanding'),
      recordFormSubtitle: document.getElementById('recordFormSubtitle'),
      moduleLedgerTitle: document.getElementById('moduleLedgerTitle'),
      moduleLedgerContent: document.getElementById('moduleLedgerContent'),
      recordEntryForm: document.getElementById('recordEntryForm'),
      itemSelect: document.getElementById('itemSelect'),
      customDescriptionInput: document.getElementById('customDescriptionInput'),
      amountInput: document.getElementById('amountInput'),
      typeSelect: document.getElementById('typeSelect'),
      quantityInput: document.getElementById('quantityInput'),
      unitInput: document.getElementById('unitInput'),
      dateInput: document.getElementById('dateInput'),
      notesInput: document.getElementById('notesInput'),
      quickAccessBtns: document.querySelectorAll('.quick-access-btn'),
      btnOverviewImport: document.getElementById('btnOverviewImport'),
      btnOverviewExport: document.getElementById('btnOverviewExport'),
      btnModuleImport: document.getElementById('btnModuleImport'),
      btnModuleExport: document.getElementById('btnModuleExport'),
      btnFullStatement: document.getElementById('btnFullStatement'),
      statementModal: document.getElementById('statementModal'),
      btnCloseStatementModal: document.getElementById('btnCloseStatementModal'),
      statementPeriodSubtitle: document.getElementById('statementPeriodSubtitle'),
      statementTableWrapper: document.getElementById('statementTableWrapper'),
      modalInflow: document.getElementById('modalInflow'),
      modalOutflow: document.getElementById('modalOutflow'),
      modalNet: document.getElementById('modalNet'),
      btnPrintStatement: document.getElementById('btnPrintStatement'),
      btnExportStatementCSV: document.getElementById('btnExportStatementCSV'),
      fileImportInput: document.getElementById('fileImportInput'),
      toastContainer: document.getElementById('toastContainer'),
      // Liability Elements
      liabilityTotalUnsettled: document.getElementById('liabilityTotalUnsettled'),
      liabilityActiveCount: document.getElementById('liabilityActiveCount'),
      liabilityTotalSettled: document.getElementById('liabilityTotalSettled'),
      liabilityFilterStatus: document.getElementById('liabilityFilterStatus'),
      liabilityTableContainer: document.getElementById('liabilityTableContainer'),
      btnAddLiabilityBtn: document.getElementById('btnAddLiabilityBtn'),
      liabilityModal: document.getElementById('liabilityModal'),
      btnCloseLiabilityModal: document.getElementById('btnCloseLiabilityModal'),
      btnCancelLiability: document.getElementById('btnCancelLiability'),
      liabilityForm: document.getElementById('liabilityForm'),
      dueCardTrigger: document.getElementById('dueCardTrigger'),
      // P&L Elements
      plGrossIncome: document.getElementById('plGrossIncome'),
      plTotalExpense: document.getElementById('plTotalExpense'),
      plNetProfit: document.getElementById('plNetProfit'),
      plCategoryBreakdownContainer: document.getElementById('plCategoryBreakdownContainer'),
      btnPrintPL: document.getElementById('btnPrintPL'),
      btnExportPL: document.getElementById('btnExportPL')
    };
  }

  // Helper: Format Currency in Indian Rupees (Rs)
  function formatCurrency(amount) {
    const num = Number(amount) || 0;
    const formatted = Math.abs(num).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return (num < 0 ? '-Rs ' : 'Rs ') + formatted;
  }

  // Save State locally and sync to MongoDB if online
  function persistState(actionType = null, payload = null) {
    localStorage.setItem('farmestate_txs', JSON.stringify(state.transactions));
    localStorage.setItem('farmestate_lbs', JSON.stringify(state.liabilities));

    if (state.isMongoConnected && actionType) {
      if (actionType === 'addTx') api.saveTransaction(payload);
      else if (actionType === 'deleteTx') api.deleteTransaction(payload);
      else if (actionType === 'addLb') api.saveLiability(payload);
      else if (actionType === 'updateLb') api.updateLiability(payload.id, payload.patch);
      else if (actionType === 'deleteLb') api.deleteLiability(payload);
      else if (actionType === 'bulk') api.bulkSync(state.transactions, state.liabilities);
    }
  }


  // Toast Notification
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    elements.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Filter transactions by current month selection
  function getFilteredTransactions(moduleCategory = null) {
    return state.transactions.filter(tx => {
      const matchModule = moduleCategory ? tx.category === moduleCategory : true;
      const matchMonth = state.currentMonth === 'all' ? true : tx.date.startsWith(state.currentMonth);
      return matchModule && matchMonth;
    });
  }

  // Get readable month name
  function getReadableMonth(monthVal) {
    if (monthVal === 'all') return 'All Time';
    const [year, month] = monthVal.split('-');
    const date = new Date(year, parseInt(month, 10) - 1, 1);
    return date.toLocaleString('default', { month: 'long', year: 'numeric' });
  }

  // Render Overview View
  function renderOverview() {
    const txs = getFilteredTransactions();
    const periodName = getReadableMonth(state.currentMonth);

    // Calculate totals
    let totalIncome = 0;
    let totalExpense = 0;
    txs.forEach(tx => {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'Income') totalIncome += amt;
      else totalExpense += amt;
    });

    const netProfit = totalIncome - totalExpense;
    const activeDuesCount = state.liabilities.filter(l => l.status === 'Pending').length;

    // Update Top Stat Cards
    elements.overviewNetProfit.textContent = formatCurrency(netProfit);
    elements.overviewTotalIncome.textContent = formatCurrency(totalIncome);
    elements.overviewTotalExpense.textContent = formatCurrency(totalExpense);
    elements.overviewDueActive.textContent = activeDuesCount.toString();

    // Activity Log Title
    elements.overviewActivityLogTitle.textContent = `Activity Log - ${periodName}`;

    // Filter by search query if any
    const searchQuery = (elements.overviewSearchInput.value || '').trim().toLowerCase();
    const displayTxs = searchQuery
      ? txs.filter(tx => 
          tx.title.toLowerCase().includes(searchQuery) ||
          tx.category.toLowerCase().includes(searchQuery) ||
          (tx.notes && tx.notes.toLowerCase().includes(searchQuery))
        )
      : txs;

    // Render Activity Log Content
    if (displayTxs.length === 0) {
      elements.overviewActivityLogContent.innerHTML = `
        <div class="empty-state">
          <p>No logs found.</p>
        </div>
      `;
    } else {
      // Render sorted by date desc
      const sorted = [...displayTxs].sort((a, b) => new Date(b.date) - new Date(a.date));
      let html = `
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Description</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Amount</th>
                <th style="text-align: right;">Action</th>
              </tr>
            </thead>
            <tbody>
      `;

      sorted.forEach(tx => {
        const catName = MODULES_CONFIG[tx.category] ? MODULES_CONFIG[tx.category].title : tx.category;
        const isIncome = tx.type === 'Income';
        html += `
          <tr>
            <td style="font-weight: 600; font-size: 12px; color: var(--color-text-muted);">${tx.date}</td>
            <td><span class="badge badge-category">${catName}</span></td>
            <td>
              <div style="font-weight: 600;">${escapeHtml(tx.title)}</div>
              ${tx.notes ? `<div style="font-size: 11px; color: var(--color-text-muted);">${escapeHtml(tx.notes)}</div>` : ''}
            </td>
            <td><span class="badge ${isIncome ? 'badge-income' : 'badge-expense'}">${tx.type}</span></td>
            <td>${tx.quantity ? `${tx.quantity} ${tx.unit || ''}` : '-'}</td>
            <td style="font-weight: 700;" class="${isIncome ? 'text-green' : 'text-red'}">
              ${isIncome ? '+' : '-'}${formatCurrency(tx.amount)}
            </td>
            <td style="text-align: right;">
              <button class="btn-table-action" onclick="window.farmApp.deleteTransaction('${tx.id}')" title="Delete record">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </td>
          </tr>
        `;
      });

      html += `</tbody></table></div>`;
      elements.overviewActivityLogContent.innerHTML = html;
    }
  }

  // Render Dynamic Module View (Poultry, Fishery, etc.)
  function renderModuleView(moduleId) {
    const config = MODULES_CONFIG[moduleId];
    if (!config) return;

    const periodName = getReadableMonth(state.currentMonth);
    elements.moduleTitle.textContent = config.title;
    elements.moduleSubtitle.textContent = config.subtitle;
    elements.recordFormSubtitle.textContent = config.formSubtitle;
    elements.moduleLedgerTitle.textContent = `Activity Ledger - ${periodName}`;

    // Populate Item Select dropdown
    elements.itemSelect.innerHTML = '';
    config.presets.forEach(preset => {
      const opt = document.createElement('option');
      opt.value = preset;
      opt.textContent = preset;
      elements.itemSelect.appendChild(opt);
    });

    // Default units and reset custom input
    elements.customDescriptionInput.classList.add('hidden');
    elements.customDescriptionInput.value = '';
    elements.unitInput.placeholder = `e.g. ${config.defaultUnit}`;
    
    // Set default date to today or 2026-08-24
    if (!elements.dateInput.value) {
      elements.dateInput.value = '2026-08-24';
    }

    // Calculate module standings
    const txs = getFilteredTransactions(moduleId);
    let modIncome = 0;
    let modExpense = 0;
    txs.forEach(tx => {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'Income') modIncome += amt;
      else modExpense += amt;
    });
    const netStanding = modIncome - modExpense;

    elements.moduleNetStanding.textContent = formatCurrency(netStanding);
    elements.moduleNetStanding.className = `standing-value ${netStanding >= 0 ? 'text-green' : 'text-red'}`;

    // Render Module Ledger Content
    if (txs.length === 0) {
      elements.moduleLedgerContent.innerHTML = `
        <div class="empty-state ledger-empty">
          <div class="empty-icon-badge">
            <span>$</span>
          </div>
          <p>No activity for this period.</p>
        </div>
      `;
    } else {
      const sorted = [...txs].sort((a, b) => new Date(b.date) - new Date(a.date));
      let html = `
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Item Description</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Amount</th>
                <th style="text-align: right;">Action</th>
              </tr>
            </thead>
            <tbody>
      `;

      sorted.forEach(tx => {
        const isIncome = tx.type === 'Income';
        html += `
          <tr>
            <td style="font-weight: 600; font-size: 12px; color: var(--color-text-muted);">${tx.date}</td>
            <td>
              <div style="font-weight: 600;">${escapeHtml(tx.title)}</div>
              ${tx.notes ? `<div style="font-size: 11px; color: var(--color-text-muted);">${escapeHtml(tx.notes)}</div>` : ''}
            </td>
            <td><span class="badge ${isIncome ? 'badge-income' : 'badge-expense'}">${tx.type}</span></td>
            <td>${tx.quantity ? `${tx.quantity} ${tx.unit || ''}` : '-'}</td>
            <td style="font-weight: 700;" class="${isIncome ? 'text-green' : 'text-red'}">
              ${isIncome ? '+' : '-'}${formatCurrency(tx.amount)}
            </td>
            <td style="text-align: right;">
              <button class="btn-table-action" onclick="window.farmApp.deleteTransaction('${tx.id}')" title="Delete record">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </td>
          </tr>
        `;
      });

      html += `</tbody></table></div>`;
      elements.moduleLedgerContent.innerHTML = html;
    }
  }

  // Render Liability View
  function renderLiabilityView() {
    let pendingTotal = 0;
    let settledTotal = 0;
    let pendingCount = 0;

    state.liabilities.forEach(l => {
      const amt = Number(l.amount) || 0;
      if (l.status === 'Pending') {
        pendingTotal += amt;
        pendingCount++;
      } else {
        settledTotal += amt;
      }
    });

    elements.liabilityTotalUnsettled.textContent = formatCurrency(pendingTotal);
    elements.liabilityActiveCount.textContent = pendingCount.toString();
    elements.liabilityTotalSettled.textContent = formatCurrency(settledTotal);

    const filter = elements.liabilityFilterStatus.value;
    const filtered = state.liabilities.filter(l => {
      if (filter === 'pending') return l.status === 'Pending';
      if (filter === 'settled') return l.status === 'Settled';
      return true;
    });

    if (filtered.length === 0) {
      elements.liabilityTableContainer.innerHTML = `
        <div class="empty-state">
          <p>No liability records found for this filter.</p>
        </div>
      `;
      return;
    }

    let html = `
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Due Date</th>
              <th>Party / Creditor Name</th>
              <th>Category</th>
              <th>Amount Due</th>
              <th>Status</th>
              <th>Notes</th>
              <th style="text-align: right;">Action</th>
            </tr>
          </thead>
          <tbody>
    `;

    filtered.forEach(l => {
      const isPending = l.status === 'Pending';
      html += `
        <tr>
          <td style="font-weight: 600; font-size: 12px; color: var(--color-text-muted);">${l.dueDate}</td>
          <td style="font-weight: 600;">${escapeHtml(l.party)}</td>
          <td><span class="badge badge-category">${l.category}</span></td>
          <td style="font-weight: 700;" class="${isPending ? 'text-red' : 'text-green'}">${formatCurrency(l.amount)}</td>
          <td>
            <button class="badge ${isPending ? 'badge-pending' : 'badge-settled'}" style="cursor: pointer; border: none;" onclick="window.farmApp.toggleLiabilityStatus('${l.id}')" title="Click to toggle status">
              ${l.status} ↺
            </button>
          </td>
          <td style="font-size: 12px; color: var(--color-text-muted);">${escapeHtml(l.notes || '-')}</td>
          <td style="text-align: right;">
            <button class="btn-table-action" onclick="window.farmApp.deleteLiability('${l.id}')" title="Delete due entry">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            </button>
          </td>
        </tr>
      `;
    });

    html += `</tbody></table></div>`;
    elements.liabilityTableContainer.innerHTML = html;
  }

  // Render Profit & Loss View
  function renderProfitLossView() {
    const txs = getFilteredTransactions();
    let totalGrossIncome = 0;
    let totalExpenses = 0;

    const categorySummary = {};
    Object.keys(MODULES_CONFIG).forEach(cat => {
      categorySummary[cat] = { income: 0, expense: 0, count: 0 };
    });

    txs.forEach(tx => {
      const amt = Number(tx.amount) || 0;
      if (!categorySummary[tx.category]) {
        categorySummary[tx.category] = { income: 0, expense: 0, count: 0 };
      }
      categorySummary[tx.category].count++;
      if (tx.type === 'Income') {
        totalGrossIncome += amt;
        categorySummary[tx.category].income += amt;
      } else {
        totalExpenses += amt;
        categorySummary[tx.category].expense += amt;
      }
    });

    const netProfit = totalGrossIncome - totalExpenses;

    elements.plGrossIncome.textContent = formatCurrency(totalGrossIncome);
    elements.plTotalExpense.textContent = formatCurrency(totalExpenses);
    elements.plNetProfit.textContent = formatCurrency(netProfit);

    let html = `
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Farm Category</th>
              <th>Total Income (Revenue)</th>
              <th>Total Expenses</th>
              <th>Net Profit / Loss</th>
              <th>Margin %</th>
              <th>Activity Count</th>
            </tr>
          </thead>
          <tbody>
    `;

    Object.entries(categorySummary).forEach(([catKey, data]) => {
      const catTitle = MODULES_CONFIG[catKey] ? MODULES_CONFIG[catKey].title : catKey;
      const catNet = data.income - data.expense;
      const margin = data.income > 0 ? ((catNet / data.income) * 100).toFixed(1) + '%' : 'N/A';

      html += `
        <tr>
          <td style="font-weight: 700; color: var(--primary-olive-dark);">
            <span class="badge badge-category" style="font-size: 12px;">${catTitle}</span>
          </td>
          <td class="text-green" style="font-weight: 600;">${formatCurrency(data.income)}</td>
          <td class="text-red" style="font-weight: 600;">${formatCurrency(data.expense)}</td>
          <td style="font-weight: 700;" class="${catNet >= 0 ? 'text-green' : 'text-red'}">
            ${formatCurrency(catNet)}
          </td>
          <td style="font-weight: 600;">${margin}</td>
          <td>${data.count} entries</td>
        </tr>
      `;
    });

    html += `</tbody></table></div>`;
    elements.plCategoryBreakdownContainer.innerHTML = html;
  }

  // Switch Navigation
  function switchModule(moduleId) {
    state.currentModule = moduleId;

    // Update navigation active states
    elements.navItems.forEach(btn => {
      if (btn.dataset.module === moduleId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Hide all view panels
    elements.viewOverview.classList.remove('active');
    elements.viewModule.classList.remove('active');
    elements.viewLiability.classList.remove('active');
    elements.viewProfitLoss.classList.remove('active');

    // Show selected panel
    if (moduleId === 'overview') {
      elements.viewOverview.classList.add('active');
      renderOverview();
    } else if (moduleId === 'liability') {
      elements.viewLiability.classList.add('active');
      renderLiabilityView();
    } else if (moduleId === 'profit-loss') {
      elements.viewProfitLoss.classList.add('active');
      renderProfitLossView();
    } else {
      elements.viewModule.classList.add('active');
      renderModuleView(moduleId);
    }
  }

  // Open Full Statement Modal
  function openStatementModal() {
    const txs = getFilteredTransactions();
    const periodName = getReadableMonth(state.currentMonth);
    elements.statementPeriodSubtitle.textContent = `Statement Period: ${periodName}`;

    let totalInflow = 0;
    let totalOutflow = 0;
    txs.forEach(tx => {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'Income') totalInflow += amt;
      else totalOutflow += amt;
    });
    const net = totalInflow - totalOutflow;

    elements.modalInflow.textContent = formatCurrency(totalInflow);
    elements.modalOutflow.textContent = formatCurrency(totalOutflow);
    elements.modalNet.textContent = formatCurrency(net);

    if (txs.length === 0) {
      elements.statementTableWrapper.innerHTML = `
        <div class="empty-state">
          <p>No transaction records found for the statement period.</p>
        </div>
      `;
    } else {
      const sorted = [...txs].sort((a, b) => new Date(a.date) - new Date(b.date));
      let runningBalance = 0;
      let html = `
        <table class="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Inflow (Income)</th>
              <th>Outflow (Expense)</th>
              <th>Running Balance</th>
            </tr>
          </thead>
          <tbody>
      `;

      sorted.forEach(tx => {
        const amt = Number(tx.amount) || 0;
        const isIncome = tx.type === 'Income';
        if (isIncome) runningBalance += amt;
        else runningBalance -= amt;

        const catTitle = MODULES_CONFIG[tx.category] ? MODULES_CONFIG[tx.category].title : tx.category;

        html += `
          <tr>
            <td style="font-weight: 600; font-size: 12px;">${tx.date}</td>
            <td><span class="badge badge-category">${catTitle}</span></td>
            <td>
              <span style="font-weight: 600;">${escapeHtml(tx.title)}</span>
              ${tx.quantity ? `<span style="font-size: 11px; color: var(--color-text-muted);"> (${tx.quantity} ${tx.unit || ''})</span>` : ''}
            </td>
            <td class="text-green" style="font-weight: 600;">${isIncome ? formatCurrency(amt) : '-'}</td>
            <td class="text-red" style="font-weight: 600;">${!isIncome ? formatCurrency(amt) : '-'}</td>
            <td style="font-weight: 700;" class="${runningBalance >= 0 ? 'text-green' : 'text-red'}">
              ${formatCurrency(runningBalance)}
            </td>
          </tr>
        `;
      });

      html += `</tbody></table>`;
      elements.statementTableWrapper.innerHTML = html;
    }

    elements.statementModal.classList.remove('hidden');
  }

  // Export Data to CSV
  function exportDataCSV(category = null) {
    const txs = getFilteredTransactions(category);
    if (txs.length === 0) {
      showToast('No records available to export.', 'error');
      return;
    }

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'ID,Date,Category,Title,Type,Quantity,Unit,Amount,Notes\r\n';

    txs.forEach(t => {
      const row = [
        `"${t.id}"`,
        `"${t.date}"`,
        `"${t.category}"`,
        `"${(t.title || '').replace(/"/g, '""')}"`,
        `"${t.type}"`,
        `"${t.quantity || ''}"`,
        `"${t.unit || ''}"`,
        `"${t.amount}"`,
        `"${(t.notes || '').replace(/"/g, '""')}"`
      ].join(',');
      csvContent += row + '\r\n';
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    const filename = `farmestate_${category || 'full'}_${state.currentMonth}.csv`;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${filename} successfully!`);
  }

  // Export Backup JSON
  function exportBackupJSON() {
    const data = {
      version: '1.0',
      exportDate: new Date().toISOString(),
      transactions: state.transactions,
      liabilities: state.liabilities
    };
    const jsonStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', jsonStr);
    link.setAttribute('download', `farmestate_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('FarmEstate backup downloaded.');
  }

  // Import JSON / CSV handler
  function handleFileImport(file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const content = e.target.result;
      try {
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(content);
          if (parsed.transactions && Array.isArray(parsed.transactions)) {
            state.transactions = parsed.transactions;
          }
          if (parsed.liabilities && Array.isArray(parsed.liabilities)) {
            state.liabilities = parsed.liabilities;
          }
          persistState('bulk');
          refreshCurrentView();
          showToast('Data imported successfully from backup!');
        } else if (file.name.endsWith('.csv')) {
          // Parse CSV rows
          const lines = content.split(/\r?\n/).filter(line => line.trim().length > 0);
          if (lines.length > 1) {
            let importedCount = 0;
            for (let i = 1; i < lines.length; i++) {
              const parts = lines[i].split(',').map(p => p.replace(/^"|"$/g, '').trim());
              if (parts.length >= 8) {
                state.transactions.push({
                  id: 'tx-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
                  date: parts[1] || '2026-08-24',
                  category: parts[2] || state.currentModule || 'poultry',
                  title: parts[3] || 'Imported Entry',
                  type: parts[4] || 'Expense',
                  quantity: parts[5] || '',
                  unit: parts[6] || '',
                  amount: parseFloat(parts[7]) || 0,
                  notes: parts[8] || ''
                });
                importedCount++;
              }
            }
            persistState('bulk');
            refreshCurrentView();
            showToast(`Imported ${importedCount} transaction rows from CSV.`);
          }
        }
      } catch (err) {
        showToast('Error reading import file: ' + err.message, 'error');
      }
    };
    reader.readAsText(file);
  }

  // Utility to escape HTML
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Refresh current active view
  function refreshCurrentView() {
    switchModule(state.currentModule);
  }

  // Global methods exposed on window for onclick events
  window.farmApp = {
    deleteTransaction: function (id) {
      if (confirm('Are you sure you want to delete this record?')) {
        state.transactions = state.transactions.filter(t => t.id !== id);
        persistState('deleteTx', id);
        refreshCurrentView();
        showToast('Record deleted.');
      }
    },
    deleteLiability: function (id) {
      if (confirm('Are you sure you want to delete this liability entry?')) {
        state.liabilities = state.liabilities.filter(l => l.id !== id);
        persistState('deleteLb', id);
        refreshCurrentView();
        showToast('Due record deleted.');
      }
    },
    toggleLiabilityStatus: function (id) {
      const item = state.liabilities.find(l => l.id === id);
      if (item) {
        item.status = item.status === 'Pending' ? 'Settled' : 'Pending';
        persistState('updateLb', { id: item.id, patch: { status: item.status } });
        renderLiabilityView();
        renderOverview();
        showToast(`Status updated to ${item.status}.`);
      }
    }
  };

  // Event Listeners Setup
  function initEventListeners() {
    // Navigation click
    elements.navItems.forEach(btn => {
      btn.addEventListener('click', () => {
        const mod = btn.dataset.module;
        switchModule(mod);
      });
    });

    // Quick Access buttons click
    elements.quickAccessBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.target;
        switchModule(target);
      });
    });

    // Sidebar collapse toggle
    elements.sidebarToggle.addEventListener('click', () => {
      state.isSidebarCollapsed = !state.isSidebarCollapsed;
      elements.sidebar.classList.toggle('collapsed', state.isSidebarCollapsed);
    });

    // Global Month Filter Change
    elements.globalMonthFilter.addEventListener('change', (e) => {
      state.currentMonth = e.target.value;
      refreshCurrentView();
    });

    // Overview Search Input
    elements.overviewSearchInput.addEventListener('input', () => {
      renderOverview();
    });

    // Preset selection change in Module Form
    elements.itemSelect.addEventListener('change', (e) => {
      if (e.target.value === 'Custom Item' || e.target.value.startsWith('Select')) {
        elements.customDescriptionInput.classList.remove('hidden');
        elements.customDescriptionInput.focus();
      } else {
        elements.customDescriptionInput.classList.add('hidden');
      }
    });

    // Record Entry Form Submit
    elements.recordEntryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const selectedItem = elements.itemSelect.value;
      let title = selectedItem;
      if (selectedItem === 'Custom Item' || selectedItem.startsWith('Select')) {
        title = elements.customDescriptionInput.value.trim() || 'Farm Operation';
      }

      const amount = parseFloat(elements.amountInput.value) || 0;
      const type = elements.typeSelect.value;
      const quantity = elements.quantityInput.value.trim();
      const unit = elements.unitInput.value.trim();
      const date = elements.dateInput.value || new Date().toISOString().slice(0, 10);
      const notes = elements.notesInput.value.trim();

      const newTx = {
        id: 'tx-' + Date.now(),
        date,
        category: state.currentModule,
        title,
        type,
        amount,
        quantity,
        unit,
        notes
      };

      state.transactions.push(newTx);
      persistState('addTx', newTx);
      renderModuleView(state.currentModule);

      // Reset form fields
      elements.amountInput.value = '0';
      elements.quantityInput.value = '';
      elements.notesInput.value = '';
      elements.customDescriptionInput.value = '';
      elements.customDescriptionInput.classList.add('hidden');

      showToast(`Logged ${type} of ${formatCurrency(amount)} successfully!`);
    });

    // Full Statement Modal
    elements.btnFullStatement.addEventListener('click', openStatementModal);
    elements.btnCloseStatementModal.addEventListener('click', () => {
      elements.statementModal.classList.add('hidden');
    });
    elements.statementModal.addEventListener('click', (e) => {
      if (e.target === elements.statementModal) {
        elements.statementModal.classList.add('hidden');
      }
    });

    elements.btnPrintStatement.addEventListener('click', () => {
      window.print();
    });

    elements.btnExportStatementCSV.addEventListener('click', () => {
      exportDataCSV();
    });

    // Overview Import & Export
    elements.btnOverviewExport.addEventListener('click', () => exportBackupJSON());
    elements.btnOverviewImport.addEventListener('click', () => elements.fileImportInput.click());

    // Module Import & Export
    elements.btnModuleExport.addEventListener('click', () => exportDataCSV(state.currentModule));
    elements.btnModuleImport.addEventListener('click', () => elements.fileImportInput.click());

    // File input change for Import
    elements.fileImportInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFileImport(e.target.files[0]);
        elements.fileImportInput.value = '';
      }
    });

    // Due Card Click -> Navigates to Liability view
    elements.dueCardTrigger.addEventListener('click', () => {
      switchModule('liability');
    });

    // Liability Filter Status Change
    elements.liabilityFilterStatus.addEventListener('change', () => {
      renderLiabilityView();
    });

    // Liability Modal
    elements.btnAddLiabilityBtn.addEventListener('click', () => {
      elements.liabilityForm.reset();
      elements.liabilityModal.classList.remove('hidden');
    });
    elements.btnCloseLiabilityModal.addEventListener('click', () => {
      elements.liabilityModal.classList.add('hidden');
    });
    elements.btnCancelLiability.addEventListener('click', () => {
      elements.liabilityModal.classList.add('hidden');
    });

    // Liability Form Submit
    elements.liabilityForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const party = document.getElementById('lPartyInput').value.trim();
      const amount = parseFloat(document.getElementById('lAmountInput').value) || 0;
      const category = document.getElementById('lTypeSelect').value;
      const dueDate = document.getElementById('lDueDateInput').value;
      const status = document.getElementById('lStatusSelect').value;
      const notes = document.getElementById('lNotesInput').value.trim();

      const newLiability = {
        id: 'lb-' + Date.now(),
        party,
        amount,
        category,
        dueDate,
        status,
        notes
      };

      state.liabilities.push(newLiability);
      persistState('addLb', newLiability);
      elements.liabilityModal.classList.add('hidden');
      renderLiabilityView();
      renderOverview();
      showToast('Liability due record saved.');
    });

    // P&L Print & Export
    elements.btnPrintPL.addEventListener('click', () => window.print());
    elements.btnExportPL.addEventListener('click', () => exportDataCSV());
  }

  // Asynchronous Database Bootstrap
  async function initDatabase() {
    updateDbStatusIndicator(false, 'Checking MongoDB connection...');
    try {
      const statusRes = await api.checkStatus();
      if (statusRes && statusRes.mongodb) {
        state.isMongoConnected = true;
        updateDbStatusIndicator(true, `Connected to MongoDB database (${statusRes.database})`);

        // Fetch transactions & liabilities from MongoDB
        const [txs, lbs] = await Promise.all([
          api.fetchTransactions(),
          api.fetchLiabilities()
        ]);

        if (txs && Array.isArray(txs) && txs.length > 0) {
          state.transactions = txs;
          localStorage.setItem('farmestate_txs', JSON.stringify(txs));
        } else if (state.transactions && state.transactions.length > 0) {
          // Sync local/initial transactions to MongoDB
          await api.bulkSync(state.transactions, state.liabilities);
        }

        if (lbs && Array.isArray(lbs) && lbs.length > 0) {
          state.liabilities = lbs;
          localStorage.setItem('farmestate_lbs', JSON.stringify(lbs));
        }

        refreshCurrentView();
      } else {
        state.isMongoConnected = false;
        updateDbStatusIndicator(false, 'MongoDB offline: using LocalStorage mode');
      }
    } catch (err) {
      console.warn('MongoDB connection check failed, using LocalStorage:', err);
      state.isMongoConnected = false;
      updateDbStatusIndicator(false, 'MongoDB offline: using LocalStorage mode');
    }
  }

  // Initialize App
  function init() {
    initDOMElements();
    initEventListeners();
    switchModule('overview');
    initDatabase();
  }

  // Start on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
