// AuraFinance - Logic Engine

// Global State
let state = {
    transactions: [],
    budgets: {},
    settings: {
        currency: 'USD'
    }
};

// Default Mock Data (loaded only on first run)
const DEFAULT_CATEGORIES = {
    // Expense Categories
    Food: { color: '#f43f5e', icon: '🍔', type: 'expense' },
    Shopping: { color: '#a855f7', icon: '🛍️', type: 'expense' },
    Housing: { color: '#3b82f6', icon: '🏠', type: 'expense' },
    Entertainment: { color: '#f59e0b', icon: '🎬', type: 'expense' },
    Utilities: { color: '#06b6d4', icon: '⚡', type: 'expense' },
    Travel: { color: '#10b981', icon: '✈️', type: 'expense' },
    Medical: { color: '#ec4899', icon: '🏥', type: 'expense' },
    // Income Categories
    Salary: { color: '#22c55e', icon: '💼', type: 'income' },
    Investment: { color: '#14b8a6', icon: '📈', type: 'income' },
    Freelance: { color: '#6366f1', icon: '💻', type: 'income' },
    Others: { color: '#6b7280', icon: '🪙', type: 'income' }
};

const CURRENCY_SYMBOLS = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    INR: '₹',
    JPY: '¥'
};

// Utility to generate dates relative to current date
function getRelativeDate(monthsAgo, dayOfMonth = 15) {
    const d = new Date();
    d.setMonth(d.getMonth() - monthsAgo);
    d.setDate(dayOfMonth);
    return d.toISOString().split('T')[0];
}

const DEFAULT_TRANSACTIONS = [
    // Income
    { id: 't1', description: 'Monthly Salary', amount: 5000, type: 'income', category: 'Salary', date: getRelativeDate(0, 1), tags: ['salary', 'main'], notes: 'Direct deposit' },
    { id: 't2', description: 'Stock Dividend', amount: 250, type: 'income', category: 'Investment', date: getRelativeDate(0, 10), tags: ['stocks', 'passive'], notes: '' },
    { id: 't3', description: 'Freelance Design', amount: 850, type: 'income', category: 'Freelance', date: getRelativeDate(0, 18), tags: ['website', 'gig'], notes: 'Landing page client' },
    { id: 't4', description: 'Monthly Salary', amount: 5000, type: 'income', category: 'Salary', date: getRelativeDate(1, 1), tags: ['salary'], notes: '' },
    { id: 't5', description: 'Crypto Staking', amount: 120, type: 'income', category: 'Investment', date: getRelativeDate(1, 15), tags: ['crypto'], notes: '' },
    { id: 't6', description: 'Monthly Salary', amount: 5000, type: 'income', category: 'Salary', date: getRelativeDate(2, 1), tags: ['salary'], notes: '' },
    { id: 't7', description: 'Side Hustle App', amount: 1500, type: 'income', category: 'Freelance', date: getRelativeDate(2, 22), tags: ['app'], notes: '' },
    { id: 't8', description: 'Monthly Salary', amount: 5000, type: 'income', category: 'Salary', date: getRelativeDate(3, 1), tags: ['salary'], notes: '' },
    { id: 't9', description: 'Monthly Salary', amount: 5000, type: 'income', category: 'Salary', date: getRelativeDate(4, 1), tags: ['salary'], notes: '' },
    { id: 'ta1', description: 'Monthly Salary', amount: 5000, type: 'income', category: 'Salary', date: getRelativeDate(5, 1), tags: ['salary'], notes: '' },
    
    // Expenses - Current Month
    { id: 'e1', description: 'Appartment Rent', amount: 1200, type: 'expense', category: 'Housing', date: getRelativeDate(0, 2), tags: ['living'], notes: 'Rent due monthly' },
    { id: 'e2', description: 'Whole Foods Market', amount: 184.50, type: 'expense', category: 'Food', date: getRelativeDate(0, 5), tags: ['groceries'], notes: 'Weekly groceries' },
    { id: 'e3', description: 'Electric & Gas Bill', amount: 112.80, type: 'expense', category: 'Utilities', date: getRelativeDate(0, 8), tags: ['bills'], notes: 'Water and electricity' },
    { id: 'e4', description: 'Netflix Premium', amount: 19.99, type: 'expense', category: 'Entertainment', date: getRelativeDate(0, 10), tags: ['subscription'], notes: '' },
    { id: 'e5', description: 'Nike Running Shoes', amount: 130.00, type: 'expense', category: 'Shopping', date: getRelativeDate(0, 12), tags: ['shoes', 'fitness'], notes: 'Air zoom' },
    { id: 'e6', description: 'Local Bistro Dinner', amount: 85.00, type: 'expense', category: 'Food', date: getRelativeDate(0, 14), tags: ['dining-out'], notes: '' },

    // Expenses - 1 Month Ago
    { id: 'e7', description: 'Appartment Rent', amount: 1200, type: 'expense', category: 'Housing', date: getRelativeDate(1, 2), tags: ['living'], notes: '' },
    { id: 'e8', description: 'Walmart Groceries', amount: 210.30, type: 'expense', category: 'Food', date: getRelativeDate(1, 4), tags: ['groceries'], notes: '' },
    { id: 'e9', description: 'Electricity Bill', amount: 98.40, type: 'expense', category: 'Utilities', date: getRelativeDate(1, 8), tags: ['bills'], notes: '' },
    { id: 'ea1', description: 'Steam Games Sale', amount: 65.00, type: 'expense', category: 'Entertainment', date: getRelativeDate(1, 12), tags: ['games'], notes: '' },
    { id: 'ea2', description: 'Zara Jacket', amount: 145.00, type: 'expense', category: 'Shopping', date: getRelativeDate(1, 18), tags: ['clothing'], notes: '' },
    { id: 'ea3', description: 'Flight Ticket NY', amount: 350.00, type: 'expense', category: 'Travel', date: getRelativeDate(1, 20), tags: ['trip'], notes: 'Business conference' },
    
    // Expenses - 2 Months Ago
    { id: 'eb1', description: 'Appartment Rent', amount: 1200, type: 'expense', category: 'Housing', date: getRelativeDate(2, 2), tags: ['living'], notes: '' },
    { id: 'eb2', description: 'Organic Store', amount: 195.40, type: 'expense', category: 'Food', date: getRelativeDate(2, 6), tags: ['groceries'], notes: '' },
    { id: 'eb3', description: 'Utility Board', amount: 135.00, type: 'expense', category: 'Utilities', date: getRelativeDate(2, 8), tags: ['bills'], notes: '' },
    { id: 'eb4', description: 'Weekend Beach Trip', amount: 480.00, type: 'expense', category: 'Travel', date: getRelativeDate(2, 14), tags: ['vacation'], notes: '' },
    { id: 'eb5', description: 'Dental Cleaning', amount: 90.00, type: 'expense', category: 'Medical', date: getRelativeDate(2, 20), tags: ['health'], notes: '' },

    // Expenses - 3 Months Ago
    { id: 'ec1', description: 'Appartment Rent', amount: 1200, type: 'expense', category: 'Housing', date: getRelativeDate(3, 2), tags: ['living'], notes: '' },
    { id: 'ec2', description: 'Groceries Store', amount: 172.90, type: 'expense', category: 'Food', date: getRelativeDate(3, 5), tags: ['groceries'], notes: '' },
    { id: 'ec3', description: 'Electric Board', amount: 104.20, type: 'expense', category: 'Utilities', date: getRelativeDate(3, 8), tags: ['bills'], notes: '' },
    { id: 'ec4', description: 'iPhone Repair', amount: 220.00, type: 'expense', category: 'Shopping', date: getRelativeDate(3, 15), tags: ['repair'], notes: 'Screen replacement' },
    
    // Expenses - 4 Months Ago
    { id: 'ed1', description: 'Appartment Rent', amount: 1200, type: 'expense', category: 'Housing', date: getRelativeDate(4, 2), tags: ['living'], notes: '' },
    { id: 'ed2', description: 'Weekly Groceries', amount: 230.10, type: 'expense', category: 'Food', date: getRelativeDate(4, 4), tags: ['groceries'], notes: '' },
    { id: 'ed3', description: 'Power Utilities', amount: 110.50, type: 'expense', category: 'Utilities', date: getRelativeDate(4, 8), tags: ['bills'], notes: '' },
    { id: 'ed4', description: 'Concert Tickets', amount: 180.00, type: 'expense', category: 'Entertainment', date: getRelativeDate(4, 18), tags: ['music'], notes: '' },

    // Expenses - 5 Months Ago
    { id: 'ee1', description: 'Appartment Rent', amount: 1200, type: 'expense', category: 'Housing', date: getRelativeDate(5, 2), tags: ['living'], notes: '' },
    { id: 'ee2', description: 'Organic Mart', amount: 165.20, type: 'expense', category: 'Food', date: getRelativeDate(5, 6), tags: ['groceries'], notes: '' },
    { id: 'ee3', description: 'Electricity', amount: 95.00, type: 'expense', category: 'Utilities', date: getRelativeDate(5, 8), tags: ['bills'], notes: '' },
    { id: 'ee4', description: 'Flu Checkup', amount: 60.00, type: 'expense', category: 'Medical', date: getRelativeDate(5, 14), tags: ['health'], notes: '' }
];

const DEFAULT_BUDGETS = {
    Housing: 1300,
    Food: 400,
    Shopping: 300,
    Entertainment: 150,
    Utilities: 200,
    Travel: 500
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    setupRouter();
    setupEventListeners();
    renderAll();
});

// App Engine Functions
function initApp() {
    // Load local storage or default data
    const localData = localStorage.getItem('aurafinance_db');
    if (localData) {
        try {
            state = JSON.parse(localData);
        } catch (e) {
            console.error('Failed to parse local storage, loading mock databases instead.', e);
            loadMockData();
        }
    } else {
        loadMockData();
    }
}

function loadMockData() {
    state.transactions = [...DEFAULT_TRANSACTIONS];
    state.budgets = { ...DEFAULT_BUDGETS };
    state.settings = { currency: 'USD' };
    saveToStorage();
}

function saveToStorage() {
    localStorage.setItem('aurafinance_db', JSON.stringify(state));
}

// Router & UI Panels Tab Toggle
function setupRouter() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');

    const routeMeta = {
        dashboard: { title: 'Dashboard', subtitle: "Welcome back! Here's your financial status overview." },
        transactions: { title: 'Transactions Ledger', subtitle: 'Manage, search, and filter your financial records.' },
        budgets: { title: 'Monthly Budgets', subtitle: 'Control category expenditures and monitor caps.' },
        analytics: { title: 'Deep Analytics', subtitle: 'View spending patterns, gauge rates, and monthly ratios.' },
        settings: { title: 'Settings & Storage', subtitle: 'Manage currencies, file backups, and clean workspaces.' }
    };

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetTab = item.getAttribute('data-tab');

            // Set active navigation button
            navItems.forEach(btn => btn.classList.remove('active'));
            item.classList.add('active');

            // Toggle views
            tabPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === `tab-${targetTab}`) {
                    pane.classList.add('active');
                }
            });

            // Set title details
            if (routeMeta[targetTab]) {
                pageTitle.textContent = routeMeta[targetTab].title;
                pageSubtitle.textContent = routeMeta[targetTab].subtitle;
            }

            // Custom renders on tab change
            if (targetTab === 'dashboard') {
                renderDashboardCharts();
            } else if (targetTab === 'budgets') {
                renderBudgets();
            } else if (targetTab === 'analytics') {
                renderAnalytics();
            } else if (targetTab === 'transactions') {
                renderTransactionsTable();
            }
        });
    });

    // Dash view view-all shortcut
    document.getElementById('btn-view-all-transactions').addEventListener('click', () => {
        const txNavButton = document.querySelector('.nav-item[data-tab="transactions"]');
        if (txNavButton) txNavButton.click();
    });
}

// Global Event Listeners
function setupEventListeners() {
    // --- Transactions Actions ---
    const txModal = document.getElementById('modal-transaction');
    const btnAddTxTrigger = document.getElementById('btn-add-transaction-trigger');
    const btnCloseTxModal = document.getElementById('btn-close-tx-modal');
    const btnCancelTxModal = document.getElementById('btn-cancel-tx-modal');
    const formTransaction = document.getElementById('form-transaction');
    const radioTxTypes = document.getElementsByName('tx-type');
    const selectCategory = document.getElementById('tx-category');

    // Populate transaction categories based on type selection
    function populateCategoriesForm(type) {
        selectCategory.innerHTML = '';
        Object.entries(DEFAULT_CATEGORIES).forEach(([catName, catObj]) => {
            if (catObj.type === type) {
                const opt = document.createElement('option');
                opt.value = catName;
                opt.textContent = `${catObj.icon} ${catName}`;
                selectCategory.appendChild(opt);
            }
        });
    }

    // Toggle category dropdown on segment change
    radioTxTypes.forEach(rad => {
        rad.addEventListener('change', (e) => {
            populateCategoriesForm(e.target.value);
        });
    });

    // Open Add Transaction modal
    btnAddTxTrigger.addEventListener('click', () => {
        document.getElementById('modal-tx-title').textContent = 'Add Transaction';
        formTransaction.reset();
        document.getElementById('tx-edit-id').value = '';
        // Set default date to today
        document.getElementById('tx-date').value = new Date().toISOString().split('T')[0];
        // Populate
        radioTxTypes[0].checked = true; // default: Expense
        populateCategoriesForm('expense');
        txModal.classList.add('active');
    });

    // Close Transaction Modals
    const closeTxModalFn = () => { txModal.classList.remove('active'); };
    btnCloseTxModal.addEventListener('click', closeTxModalFn);
    btnCancelTxModal.addEventListener('click', closeTxModalFn);

    // Save/Add/Edit Transaction form submission
    formTransaction.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('tx-edit-id').value;
        const type = formTransaction.elements['tx-type'].value;
        const description = document.getElementById('tx-description').value.trim();
        const amount = parseFloat(document.getElementById('tx-amount').value);
        const date = document.getElementById('tx-date').value;
        const category = document.getElementById('tx-category').value;
        const tagsRaw = document.getElementById('tx-tags').value;
        const notes = document.getElementById('tx-notes').value.trim();

        const tags = tagsRaw ? tagsRaw.split(',').map(t => t.trim().toLowerCase()).filter(t => t !== '') : [];

        if (id) {
            // Edit Mode
            const index = state.transactions.findIndex(t => t.id === id);
            if (index !== -1) {
                state.transactions[index] = { id, description, amount, type, category, date, tags, notes };
                showToast('Transaction updated successfully!', 'success');
            }
        } else {
            // New Mode
            const newTx = {
                id: 'tx_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
                description, amount, type, category, date, tags, notes
            };
            state.transactions.push(newTx);
            showToast('Transaction added successfully!', 'success');
        }

        // Sort descending by date
        state.transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

        saveToStorage();
        closeTxModalFn();
        renderAll();
    });

    // --- Budgets Actions ---
    const budgetModal = document.getElementById('modal-budget');
    const btnAddBudgetTrigger = document.getElementById('btn-configure-budget-trigger');
    const btnCloseBudgetModal = document.getElementById('btn-close-budget-modal');
    const btnCancelBudgetModal = document.getElementById('btn-cancel-budget-modal');
    const formBudget = document.getElementById('form-budget');
    const selectBudgetCategory = document.getElementById('budget-category');

    // Populate budget categories (Expense types only)
    function populateBudgetCategories() {
        selectBudgetCategory.innerHTML = '';
        Object.entries(DEFAULT_CATEGORIES).forEach(([catName, catObj]) => {
            if (catObj.type === 'expense') {
                const opt = document.createElement('option');
                opt.value = catName;
                opt.textContent = `${catObj.icon} ${catName}`;
                selectBudgetCategory.appendChild(opt);
            }
        });
    }

    btnAddBudgetTrigger.addEventListener('click', () => {
        populateBudgetCategories();
        formBudget.reset();
        budgetModal.classList.add('active');
    });

    const closeBudgetModalFn = () => { budgetModal.classList.remove('active'); };
    btnCloseBudgetModal.addEventListener('click', closeBudgetModalFn);
    btnCancelBudgetModal.addEventListener('click', closeBudgetModalFn);

    // Save Budget limit
    formBudget.addEventListener('submit', (e) => {
        e.preventDefault();
        const cat = selectBudgetCategory.value;
        const limit = parseFloat(document.getElementById('budget-limit').value);

        state.budgets[cat] = limit;
        showToast(`Budget for ${cat} configured to ${formatCurrency(limit)}!`, 'success');

        saveToStorage();
        closeBudgetModalFn();
        renderBudgets();
        renderDashboardSummary();
    });

    // --- Filters & Searching (Transactions Tab) ---
    const txSearch = document.getElementById('tx-search');
    const txFilterType = document.getElementById('tx-filter-type');
    const txFilterCategory = document.getElementById('tx-filter-category');
    const txFilterDate = document.getElementById('tx-filter-date');

    const triggerFilter = () => {
        currentPage = 1;
        renderTransactionsTable();
    };

    txSearch.addEventListener('input', triggerFilter);
    txFilterType.addEventListener('change', () => {
        // Update category options based on type
        populateCategoryFilterDropdown(txFilterType.value);
        triggerFilter();
    });
    txFilterCategory.addEventListener('change', triggerFilter);
    txFilterDate.addEventListener('change', triggerFilter);

    // --- Settings Panels Actions ---
    const selectCurrency = document.getElementById('setting-currency');
    const fileImportInput = document.getElementById('import-file-input');
    const btnPurge = document.getElementById('btn-purge-data');

    selectCurrency.value = state.settings.currency || 'USD';
    selectCurrency.addEventListener('change', (e) => {
        state.settings.currency = e.target.value;
        saveToStorage();
        showToast(`Currency updated to ${state.settings.currency}!`, 'success');
        renderAll();
    });

    btnPurge.addEventListener('click', () => {
        if (confirm('Are you absolutely sure you want to purge all transactions, custom budgets and configurations? This will restore mock databases.')) {
            loadMockData();
            showToast('Application database purged and restored to defaults.', 'warning');
            renderAll();
        }
    });

    // Backup Data Portability Actions
    document.getElementById('btn-export-json').addEventListener('click', exportDatabaseJSON);
    document.getElementById('btn-export-csv').addEventListener('click', exportDatabaseCSV);

    fileImportInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(evt) {
            try {
                const parsed = JSON.parse(evt.target.result);
                if (parsed && Array.isArray(parsed.transactions)) {
                    state = parsed;
                    saveToStorage();
                    showToast('Database imported successfully!', 'success');
                    renderAll();
                } else {
                    showToast('Invalid backup file structure.', 'error');
                }
            } catch (err) {
                showToast('Failed to parse JSON file.', 'error');
            }
        };
        reader.readAsText(file);
        fileImportInput.value = ''; // clear input
    });
}

// Currency Formatting Helper
function formatCurrency(val) {
    const sym = CURRENCY_SYMBOLS[state.settings.currency] || '$';
    return `${sym}${Number(val).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Main Render Hub
function renderAll() {
    populateCategoryFilters();
    renderDashboardSummary();
    renderDashboardCharts();
    renderRecentTransactions();
    renderTransactionsTable();
    renderBudgets();
    renderAnalytics();
}

// ----------------------------------------------------
// UI RENDERING PARTS
// ----------------------------------------------------

// Category Filter Populators
function populateCategoryFilters() {
    const txFilterCat = document.getElementById('tx-filter-category');
    const activeVal = txFilterCat.value;
    
    populateCategoryFilterDropdown(document.getElementById('tx-filter-type').value);
}

function populateCategoryFilterDropdown(type) {
    const txFilterCat = document.getElementById('tx-filter-category');
    txFilterCat.innerHTML = '<option value="all">All Categories</option>';
    
    Object.entries(DEFAULT_CATEGORIES).forEach(([catName, catObj]) => {
        if (type === 'all' || catObj.type === type) {
            const opt = document.createElement('option');
            opt.value = catName;
            opt.textContent = `${catObj.icon} ${catName}`;
            txFilterCat.appendChild(opt);
        }
    });
}

// Dashboard metrics cards calculations
function renderDashboardSummary() {
    const totalBalanceEl = document.getElementById('total-balance');
    const totalIncomeEl = document.getElementById('total-income');
    const totalExpenseEl = document.getElementById('total-expense');
    const trendEl = document.getElementById('balance-trend');

    // Focus calculations on current calendar month
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let mIncome = 0;
    let mExpense = 0;
    let totalAllTime = 0;

    state.transactions.forEach(t => {
        const tDate = new Date(t.date);
        const amt = Number(t.amount);
        if (t.type === 'income') {
            totalAllTime += amt;
            if (tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear) {
                mIncome += amt;
            }
        } else {
            totalAllTime -= amt;
            if (tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear) {
                mExpense += amt;
            }
        }
    });

    totalBalanceEl.textContent = formatCurrency(totalAllTime);
    totalIncomeEl.textContent = formatCurrency(mIncome);
    totalExpenseEl.textContent = formatCurrency(mExpense);

    // Calculate trend percentage comparison with previous month
    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

    let pmExpense = 0;
    state.transactions.forEach(t => {
        if (t.type === 'expense') {
            const tDate = new Date(t.date);
            if (tDate.getMonth() === prevMonth && tDate.getFullYear() === prevYear) {
                pmExpense += Number(t.amount);
            }
        }
    });

    if (pmExpense > 0) {
        const pctDiff = ((mExpense - pmExpense) / pmExpense) * 100;
        const trendIcon = pctDiff > 0 ? 
            `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>` : 
            `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>`;
        const pctFormatted = Math.abs(pctDiff).toFixed(0);
        
        trendEl.className = `metric-trend ${pctDiff > 0 ? 'text-danger' : 'text-success'}`;
        trendEl.innerHTML = `${trendIcon} <span>${pctFormatted}% from last month</span>`;
    } else {
        trendEl.className = 'metric-trend';
        trendEl.innerHTML = `<span>No comparative monthly database</span>`;
    }
}

// Recent Activity summary
function renderRecentTransactions() {
    const tbody = document.getElementById('recent-transactions-tbody');
    tbody.innerHTML = '';

    const recents = state.transactions.slice(0, 5);

    if (recents.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-secondary py-4">No recent activity found. Click "New Transaction" to add data.</td></tr>`;
        return;
    }

    recents.forEach(t => {
        const tr = document.createElement('tr');
        const catConfig = DEFAULT_CATEGORIES[t.category] || { color: '#6b7280', icon: '🪙' };
        
        const sign = t.type === 'income' ? '+' : '-';
        const valClass = t.type === 'income' ? 'text-success font-semibold' : 'font-semibold';

        tr.innerHTML = `
            <td>
                <div class="tx-title-wrapper">
                    <span class="tx-title">${escapeHTML(t.description)}</span>
                    <div class="tx-tags">
                        ${t.tags.map(tag => `<span class="tx-tag">#${escapeHTML(tag)}</span>`).join('')}
                    </div>
                </div>
            </td>
            <td>
                <span class="category-badge" style="background-color: ${catConfig.color}20; color: ${catConfig.color}; border: 1px solid ${catConfig.color}35;">
                    <span class="category-icon">${catConfig.icon}</span>
                    <span>${t.category}</span>
                </span>
            </td>
            <td>${formatDate(t.date)}</td>
            <td class="${valClass}">${sign} ${formatCurrency(t.amount)}</td>
            <td class="text-right">
                <button class="table-action-btn edit-tx-btn" data-id="${t.id}" title="Edit Transaction">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button class="table-action-btn delete delete-tx-btn" data-id="${t.id}" title="Delete Transaction">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Wire actions
    tbody.querySelectorAll('.edit-tx-btn').forEach(btn => {
        btn.addEventListener('click', () => editTransactionTrigger(btn.getAttribute('data-id')));
    });
    tbody.querySelectorAll('.delete-tx-btn').forEach(btn => {
        btn.addEventListener('click', () => deleteTransactionTrigger(btn.getAttribute('data-id')));
    });
}

// All transactions table with search, filters, pagination
let currentPage = 1;
const itemsPerPage = 8;

function renderTransactionsTable() {
    const tbody = document.getElementById('all-transactions-tbody');
    const paginationEl = document.getElementById('transactions-pagination');
    const countEl = document.getElementById('transaction-count');

    if (!tbody) return;

    // Filters
    const query = document.getElementById('tx-search').value.toLowerCase();
    const type = document.getElementById('tx-filter-type').value;
    const cat = document.getElementById('tx-filter-category').value;
    const dateRange = document.getElementById('tx-filter-date').value;

    const filtered = state.transactions.filter(t => {
        // Query filter
        const matchQuery = t.description.toLowerCase().includes(query) || 
                           (t.notes && t.notes.toLowerCase().includes(query)) ||
                           t.tags.some(tag => tag.toLowerCase().includes(query));
        
        // Type filter
        const matchType = type === 'all' || t.type === type;
        
        // Category filter
        const matchCat = cat === 'all' || t.category === cat;

        // Date range filter
        let matchDate = true;
        const tDate = new Date(t.date);
        const now = new Date();
        if (dateRange === 'this-month') {
            matchDate = tDate.getMonth() === now.getMonth() && tDate.getFullYear() === now.getFullYear();
        } else if (dateRange === 'last-month') {
            const lastMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
            const lastYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
            matchDate = tDate.getMonth() === lastMonth && tDate.getFullYear() === lastYear;
        } else if (dateRange === 'this-year') {
            matchDate = tDate.getFullYear() === now.getFullYear();
        }

        return matchQuery && matchType && matchCat && matchDate;
    });

    countEl.textContent = `${filtered.length} transactions found`;

    // Pagination
    const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
    if (currentPage > totalPages) currentPage = totalPages;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedItems = filtered.slice(startIndex, startIndex + itemsPerPage);

    tbody.innerHTML = '';

    if (paginatedItems.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-secondary py-4">No transactions match your search filters.</td></tr>`;
        paginationEl.innerHTML = '';
        return;
    }

    paginatedItems.forEach(t => {
        const tr = document.createElement('tr');
        const catConfig = DEFAULT_CATEGORIES[t.category] || { color: '#6b7280', icon: '🪙' };
        
        const sign = t.type === 'income' ? '+' : '-';
        const valClass = t.type === 'income' ? 'text-success font-semibold' : 'font-semibold';

        tr.innerHTML = `
            <td>
                <div class="tx-title-wrapper">
                    <span class="tx-title">${escapeHTML(t.description)}</span>
                    <div class="tx-tags">
                        ${t.tags.map(tag => `<span class="tx-tag">#${escapeHTML(tag)}</span>`).join('')}
                    </div>
                </div>
            </td>
            <td>
                <span class="category-badge" style="background-color: ${catConfig.color}20; color: ${catConfig.color}; border: 1px solid ${catConfig.color}35;">
                    <span class="category-icon">${catConfig.icon}</span>
                    <span>${t.category}</span>
                </span>
            </td>
            <td>${formatDate(t.date)}</td>
            <td class="${valClass}">${sign} ${formatCurrency(t.amount)}</td>
            <td class="text-right">
                <button class="table-action-btn edit-tx-btn" data-id="${t.id}" title="Edit">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button class="table-action-btn delete delete-tx-btn" data-id="${t.id}" title="Delete">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Pagination elements
    paginationEl.innerHTML = `
        <span class="text-secondary small">Showing ${startIndex + 1}-${Math.min(startIndex + itemsPerPage, filtered.length)} of ${filtered.length} items</span>
        <div class="pagination-controls">
            <button class="pagination-btn" id="pagination-prev" ${currentPage === 1 ? 'disabled' : ''}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <span class="small font-semibold">Page ${currentPage} of ${totalPages}</span>
            <button class="pagination-btn" id="pagination-next" ${currentPage === totalPages ? 'disabled' : ''}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
        </div>
    `;

    document.getElementById('pagination-prev').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderTransactionsTable();
        }
    });

    document.getElementById('pagination-next').addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderTransactionsTable();
        }
    });

    // Wire edit & delete triggers
    tbody.querySelectorAll('.edit-tx-btn').forEach(btn => {
        btn.addEventListener('click', () => editTransactionTrigger(btn.getAttribute('data-id')));
    });
    tbody.querySelectorAll('.delete-tx-btn').forEach(btn => {
        btn.addEventListener('click', () => deleteTransactionTrigger(btn.getAttribute('data-id')));
    });
}

// Transaction Edit Actions
function editTransactionTrigger(id) {
    const t = state.transactions.find(tx => tx.id === id);
    if (!t) return;

    document.getElementById('modal-tx-title').textContent = 'Edit Transaction';
    document.getElementById('tx-edit-id').value = t.id;
    document.getElementById('tx-description').value = t.description;
    document.getElementById('tx-amount').value = t.amount;
    document.getElementById('tx-date').value = t.date;
    document.getElementById('tx-tags').value = t.tags.join(', ');
    document.getElementById('tx-notes').value = t.notes || '';

    // Segment control select
    const radioTxTypes = document.getElementsByName('tx-type');
    if (t.type === 'expense') {
        radioTxTypes[0].checked = true;
    } else {
        radioTxTypes[1].checked = true;
    }

    // Populate category dropdown
    const selectCategory = document.getElementById('tx-category');
    selectCategory.innerHTML = '';
    Object.entries(DEFAULT_CATEGORIES).forEach(([catName, catObj]) => {
        if (catObj.type === t.type) {
            const opt = document.createElement('option');
            opt.value = catName;
            opt.textContent = `${catObj.icon} ${catName}`;
            selectCategory.appendChild(opt);
        }
    });
    selectCategory.value = t.category;

    // Show modal
    document.getElementById('modal-transaction').classList.add('active');
}

// Delete action
function deleteTransactionTrigger(id) {
    if (confirm('Are you sure you want to delete this transaction record?')) {
        state.transactions = state.transactions.filter(t => t.id !== id);
        saveToStorage();
        showToast('Transaction record removed.', 'warning');
        renderAll();
    }
}

// ----------------------------------------------------
// CHART & METRIC GENERATION
// ----------------------------------------------------

// Render Dashboard Analytics Visualizer
function renderDashboardCharts() {
    // Current Month expenses
    const now = new Date();
    const curMonth = now.getMonth();
    const curYear = now.getFullYear();

    // 1. Calculate category breakdowns
    const expensesByCategory = {};
    let totalExpensesThisMonth = 0;

    state.transactions.forEach(t => {
        const tDate = new Date(t.date);
        if (t.type === 'expense' && tDate.getMonth() === curMonth && tDate.getFullYear() === curYear) {
            expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + Number(t.amount);
            totalExpensesThisMonth += Number(t.amount);
        }
    });

    document.getElementById('donut-total').textContent = formatCurrency(totalExpensesThisMonth);

    // Render Donut Chart segments
    const segmentGroup = document.getElementById('donut-segments');
    const legendContainer = document.getElementById('donut-legend-container');
    segmentGroup.innerHTML = '';
    legendContainer.innerHTML = '';

    if (totalExpensesThisMonth === 0) {
        // Render Empty state circular graph
        segmentGroup.innerHTML = `<circle cx="100" cy="100" r="70" class="donut-bg" stroke="#1d1d22" stroke-width="14" fill="none" />`;
        legendContainer.innerHTML = `<div class="text-secondary small text-center w-full" style="grid-column: span 2;">No expenses this month to graph.</div>`;
    } else {
        // Calculate arcs
        let accumPercent = 0;
        const radius = 70;
        const circumference = 2 * Math.PI * radius; // ~439.8

        const sortedBreakdown = Object.entries(expensesByCategory).sort((a, b) => b[1] - a[1]);

        sortedBreakdown.forEach(([cat, amount], idx) => {
            const catConfig = DEFAULT_CATEGORIES[cat] || { color: '#6b7280', icon: '🪙' };
            const pct = amount / totalExpensesThisMonth;
            
            // Draw Circle Ring segment
            const strokeLength = circumference * pct;
            const strokeOffset = circumference - (circumference * accumPercent);
            
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', '100');
            circle.setAttribute('cy', '100');
            circle.setAttribute('r', radius.toString());
            circle.setAttribute('class', 'donut-segment');
            circle.setAttribute('stroke', catConfig.color);
            circle.setAttribute('stroke-dasharray', `${strokeLength} ${circumference}`);
            circle.setAttribute('stroke-dashoffset', strokeOffset.toString());
            circle.setAttribute('transform', 'rotate(-90 100 100)'); // start top center
            circle.setAttribute('data-category', cat);
            circle.setAttribute('data-amount', amount.toString());
            circle.setAttribute('data-pct', (pct * 100).toFixed(0).toString());

            // Hover tooltip interactivity
            circle.addEventListener('mouseenter', () => {
                document.getElementById('donut-total').textContent = formatCurrency(amount);
                document.querySelector('.donut-center-label').textContent = `${catConfig.icon} ${cat}`;
            });
            circle.addEventListener('mouseleave', () => {
                document.getElementById('donut-total').textContent = formatCurrency(totalExpensesThisMonth);
                document.querySelector('.donut-center-label').textContent = 'Expenses';
            });

            segmentGroup.appendChild(circle);

            // Add legend Item
            const legendItem = document.createElement('div');
            legendItem.className = 'legend-item';
            legendItem.innerHTML = `
                <span class="legend-color" style="background-color: ${catConfig.color};"></span>
                <span class="legend-label">${catConfig.icon} ${cat}</span>
                <span class="legend-value">${(pct * 100).toFixed(0)}%</span>
            `;

            // Hover legend highlights chart segment
            legendItem.addEventListener('mouseenter', () => {
                circle.setAttribute('stroke-width', '18');
                document.getElementById('donut-total').textContent = formatCurrency(amount);
                document.querySelector('.donut-center-label').textContent = `${catConfig.icon} ${cat}`;
            });
            legendItem.addEventListener('mouseleave', () => {
                circle.setAttribute('stroke-width', '14');
                document.getElementById('donut-total').textContent = formatCurrency(totalExpensesThisMonth);
                document.querySelector('.donut-center-label').textContent = 'Expenses';
            });

            legendContainer.appendChild(legendItem);

            accumPercent += pct;
        });
    }

    // 2. Render Monthly Bar Chart (Last 6 Months Comparison)
    renderMonthlyBarChart();
}

function renderMonthlyBarChart() {
    const svg = document.getElementById('bar-chart-svg');
    if (!svg) return;

    svg.innerHTML = '';

    // Calculate details for last 6 months
    const monthsData = [];
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
        const d = new Date();
        d.setMonth(now.getMonth() - i);
        monthsData.push({
            label: d.toLocaleString('default', { month: 'short' }),
            monthNum: d.getMonth(),
            yearNum: d.getFullYear(),
            income: 0,
            expense: 0
        });
    }

    // Accumulate transaction data
    state.transactions.forEach(t => {
        const tDate = new Date(t.date);
        const tMonth = tDate.getMonth();
        const tYear = tDate.getFullYear();

        monthsData.forEach(m => {
            if (m.monthNum === tMonth && m.yearNum === tYear) {
                if (t.type === 'income') {
                    m.income += Number(t.amount);
                } else {
                    m.expense += Number(t.amount);
                }
            }
        });
    });

    // Chart Dimensions
    const svgWidth = 500;
    const svgHeight = 220;
    const chartPaddingLeft = 45;
    const chartPaddingRight = 15;
    const chartPaddingTop = 15;
    const chartPaddingBottom = 30;

    const plotWidth = svgWidth - chartPaddingLeft - chartPaddingRight;
    const plotHeight = svgHeight - chartPaddingTop - chartPaddingBottom;

    // Find Max Value
    let maxVal = 1000;
    monthsData.forEach(m => {
        if (m.income > maxVal) maxVal = m.income;
        if (m.expense > maxVal) maxVal = m.expense;
    });
    maxVal = Math.ceil(maxVal / 1000) * 1000; // round up to neat thousand

    // Draw Gridlines and left Y labels
    const gridDivisions = 4;
    for (let i = 0; i <= gridDivisions; i++) {
        const gridVal = (maxVal / gridDivisions) * i;
        const y = chartPaddingTop + plotHeight - (plotHeight * (i / gridDivisions));
        
        // Draw gridline path
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', chartPaddingLeft.toString());
        line.setAttribute('y1', y.toString());
        line.setAttribute('x2', (svgWidth - chartPaddingRight).toString());
        line.setAttribute('y2', y.toString());
        line.setAttribute('class', 'grid-line');
        svg.appendChild(line);

        // Draw text label
        const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        txt.setAttribute('x', (chartPaddingLeft - 10).toString());
        txt.setAttribute('y', (y + 4).toString());
        txt.setAttribute('class', 'chart-axis-text');
        txt.setAttribute('text-anchor', 'end');
        txt.textContent = gridVal >= 1000 ? `${(gridVal / 1000).toFixed(0)}k` : gridVal.toString();
        svg.appendChild(txt);
    }

    // Draw bars
    const numMonths = monthsData.length;
    const colGroupWidth = plotWidth / numMonths;
    const barWidth = Math.min(16, colGroupWidth * 0.3);
    const gapBetweenBars = 3;

    monthsData.forEach((m, idx) => {
        const colCenter = chartPaddingLeft + (colGroupWidth * idx) + (colGroupWidth / 2);
        
        // Coordinates for Income Bar
        const incHeight = (m.income / maxVal) * plotHeight;
        const incY = chartPaddingTop + plotHeight - incHeight;
        const incX = colCenter - barWidth - (gapBetweenBars / 2);

        // Coordinates for Expense Bar
        const expHeight = (m.expense / maxVal) * plotHeight;
        const expY = chartPaddingTop + plotHeight - expHeight;
        const expX = colCenter + (gapBetweenBars / 2);

        // Create group container for tooltips
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('class', 'chart-bar-group');

        // Draw Income Rect
        if (m.income > 0) {
            const rectInc = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rectInc.setAttribute('x', incX.toString());
            rectInc.setAttribute('y', incY.toString());
            rectInc.setAttribute('width', barWidth.toString());
            rectInc.setAttribute('height', incHeight.toString());
            rectInc.setAttribute('fill', 'url(#inc-bar-gradient)');
            rectInc.setAttribute('rx', '3');
            
            // Add native hover title details
            const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
            title.textContent = `${m.label}: Income ${formatCurrency(m.income)}`;
            rectInc.appendChild(title);

            group.appendChild(rectInc);
        }

        // Draw Expense Rect
        if (m.expense > 0) {
            const rectExp = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rectExp.setAttribute('x', expX.toString());
            rectExp.setAttribute('y', expY.toString());
            rectExp.setAttribute('width', barWidth.toString());
            rectExp.setAttribute('height', expHeight.toString());
            rectExp.setAttribute('fill', 'url(#exp-bar-gradient)');
            rectExp.setAttribute('rx', '3');

            // Add title details
            const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
            title.textContent = `${m.label}: Expense ${formatCurrency(m.expense)}`;
            rectExp.appendChild(title);

            group.appendChild(rectExp);
        }

        svg.appendChild(group);

        // Draw bottom X axis labels (Month)
        const labelText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        labelText.setAttribute('x', colCenter.toString());
        labelText.setAttribute('y', (svgHeight - chartPaddingBottom + 18).toString());
        labelText.setAttribute('class', 'chart-axis-text');
        labelText.setAttribute('text-anchor', 'middle');
        labelText.textContent = m.label;
        svg.appendChild(labelText);
    });

    // Add gradients to SVGs
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    
    // Income gradient
    const gradInc = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradInc.setAttribute('id', 'inc-bar-gradient');
    gradInc.setAttribute('x1', '0%');
    gradInc.setAttribute('y1', '0%');
    gradInc.setAttribute('x2', '0%');
    gradInc.setAttribute('y2', '100%');
    gradInc.innerHTML = `<stop offset="0%" stop-color="#10b981" /><stop offset="100%" stop-color="#059669" />`;
    defs.appendChild(gradInc);

    // Expense gradient
    const gradExp = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradExp.setAttribute('id', 'exp-bar-gradient');
    gradExp.setAttribute('x1', '0%');
    gradExp.setAttribute('y1', '0%');
    gradExp.setAttribute('x2', '0%');
    gradExp.setAttribute('y2', '100%');
    gradExp.innerHTML = `<stop offset="0%" stop-color="#f43f5e" /><stop offset="100%" stop-color="#e11d48" />`;
    defs.appendChild(gradExp);

    svg.appendChild(defs);

    // Draw Main Axis Base line
    const axis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    axis.setAttribute('x1', chartPaddingLeft.toString());
    axis.setAttribute('y1', (svgHeight - chartPaddingBottom).toString());
    axis.setAttribute('x2', (svgWidth - chartPaddingRight).toString());
    axis.setAttribute('y2', (svgHeight - chartPaddingBottom).toString());
    axis.setAttribute('class', 'chart-axis-line');
    svg.appendChild(axis);
}

// ----------------------------------------------------
// BUDGETS PAGE
// ----------------------------------------------------
function renderBudgets() {
    const container = document.getElementById('budget-progress-container');
    if (!container) return;

    container.innerHTML = '';

    // Calculate current month's expenses per category
    const now = new Date();
    const curMonth = now.getMonth();
    const curYear = now.getFullYear();

    const spending = {};
    state.transactions.forEach(t => {
        const tDate = new Date(t.date);
        if (t.type === 'expense' && tDate.getMonth() === curMonth && tDate.getFullYear() === curYear) {
            spending[t.category] = (spending[t.category] || 0) + Number(t.amount);
        }
    });

    const activeBudgets = Object.entries(state.budgets);

    if (activeBudgets.length === 0) {
        container.innerHTML = `<div class="card text-center" style="grid-column: span 2; padding: 40px;"><p class="text-secondary">No budgets set yet. Click "Set a Budget" above to manage spending caps.</p></div>`;
        return;
    }

    activeBudgets.forEach(([catName, limit]) => {
        const spent = spending[catName] || 0;
        const catConfig = DEFAULT_CATEGORIES[catName] || { color: '#6b7280', icon: '🪙' };
        const percent = Math.min(100, (spent / limit) * 100);

        // progress color coding
        let barColor = 'var(--success)';
        if (percent >= 90) {
            barColor = 'var(--danger)';
        } else if (percent >= 70) {
            barColor = 'var(--warning)';
        }

        const rem = limit - spent;
        const remText = rem >= 0 ? `${formatCurrency(rem)} left` : `${formatCurrency(Math.abs(rem))} over limit`;
        const remClass = rem >= 0 ? 'text-secondary' : 'text-danger font-semibold';

        const card = document.createElement('div');
        card.className = 'budget-progress-card card';
        card.innerHTML = `
            <div class="budget-progress-header">
                <span class="category-badge" style="background-color: ${catConfig.color}20; color: ${catConfig.color}; border: 1px solid ${catConfig.color}35;">
                    <span class="category-icon">${catConfig.icon}</span>
                    <span>${catName}</span>
                </span>
                <span class="budget-progress-value">${percent.toFixed(0)}%</span>
            </div>
            
            <div class="progress-bar-container">
                <div class="progress-bar-fill" style="width: ${percent}%; background-color: ${barColor};"></div>
            </div>
            
            <div class="budget-progress-details">
                <span>Spent: <strong>${formatCurrency(spent)}</strong> / ${formatCurrency(limit)}</span>
                <span class="${remClass}">${remText}</span>
            </div>
        `;
        container.appendChild(card);
    });
}

// ----------------------------------------------------
// ANALYTICS PAGE RENDERS
// ----------------------------------------------------
function renderAnalytics() {
    // 1. Calculate Budget Health Index (Gauge)
    renderBudgetHealthGauge();

    // 2. Savings Ratio
    renderSavingsRatio();

    // 3. Render Monthly Category Trends grid comparison
    renderTrendsMatrix();
}

function renderBudgetHealthGauge() {
    const fill = document.getElementById('gauge-fill');
    const label = document.getElementById('gauge-percentage-label');
    const desc = document.getElementById('gauge-desc');

    const now = new Date();
    const curMonth = now.getMonth();
    const curYear = now.getFullYear();

    let totalBudget = 0;
    let totalSpentInBudgetCategories = 0;

    Object.entries(state.budgets).forEach(([cat, limit]) => {
        totalBudget += limit;
        
        // Sum spent
        state.transactions.forEach(t => {
            const tDate = new Date(t.date);
            if (t.type === 'expense' && t.category === cat && tDate.getMonth() === curMonth && tDate.getFullYear() === curYear) {
                totalSpentInBudgetCategories += Number(t.amount);
            }
        });
    });

    if (totalBudget === 0) {
        label.textContent = '0%';
        fill.style.strokeDashoffset = '251.2';
        desc.textContent = 'No budgets configured for calculations.';
        return;
    }

    const pct = Math.min(100, (totalSpentInBudgetCategories / totalBudget) * 100);
    label.textContent = `${pct.toFixed(0)}%`;

    // SVG path dasharray is 251.2. offset moves fill
    const offset = 251.2 - (251.2 * (pct / 100));
    fill.style.strokeDashoffset = offset.toString();

    // Update status descriptions
    if (pct >= 100) {
        desc.className = 'text-center text-danger font-semibold small';
        desc.textContent = 'Global budget limits EXCEEDED! Immediate savings correction needed.';
    } else if (pct >= 85) {
        desc.className = 'text-center text-warning font-semibold small';
        desc.textContent = 'Approaching global budget limits. Tighten discretionary funds.';
    } else {
        desc.className = 'text-center text-success small';
        desc.textContent = 'Global budgets under excellent safety thresholds.';
    }
}

function renderSavingsRatio() {
    const incBar = document.getElementById('ratio-inc-bar');
    const expBar = document.getElementById('ratio-exp-bar');
    const incLabel = document.getElementById('ratio-savings-pct');
    const expLabel = document.getElementById('ratio-expense-pct');

    const now = new Date();
    const curMonth = now.getMonth();
    const curYear = now.getFullYear();

    let inc = 0;
    let exp = 0;

    state.transactions.forEach(t => {
        const tDate = new Date(t.date);
        if (tDate.getMonth() === curMonth && tDate.getFullYear() === curYear) {
            if (t.type === 'income') inc += Number(t.amount);
            else exp += Number(t.amount);
        }
    });

    if (inc === 0 && exp === 0) {
        incBar.style.width = '50%';
        expBar.style.width = '50%';
        incLabel.textContent = 'N/A';
        expLabel.textContent = 'N/A';
        return;
    }

    const total = inc + exp;
    const incPct = (inc / total) * 100;
    const expPct = (exp / total) * 100;

    incBar.style.width = `${incPct}%`;
    expBar.style.width = `${expPct}%`;

    incLabel.textContent = `${incPct.toFixed(0)}% (${formatCurrency(inc)})`;
    expLabel.textContent = `${expPct.toFixed(0)}% (${formatCurrency(exp)})`;
}

function renderTrendsMatrix() {
    const table = document.getElementById('trends-table');
    if (!table) return;

    const thead = table.querySelector('thead');
    const tbody = table.querySelector('tbody');

    // Months details
    const months = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
        const d = new Date();
        d.setMonth(now.getMonth() - i);
        months.push({
            label: d.toLocaleString('default', { month: 'short' }),
            num: d.getMonth(),
            year: d.getFullYear()
        });
    }

    // Set Header columns
    thead.innerHTML = `
        <tr>
            <th style="text-align: left;">Category</th>
            ${months.map(m => `<th>${m.label}</th>`).join('')}
        </tr>
    `;

    // Filter transaction data
    const expenseCategories = Object.keys(DEFAULT_CATEGORIES).filter(c => DEFAULT_CATEGORIES[c].type === 'expense');
    tbody.innerHTML = '';

    expenseCategories.forEach(cat => {
        const tr = document.createElement('tr');
        const catConfig = DEFAULT_CATEGORIES[cat];
        
        let rowHTML = `
            <td style="text-align: left;">
                <span class="category-badge" style="background-color: ${catConfig.color}20; color: ${catConfig.color}; border: 1px solid ${catConfig.color}35;">
                    <span class="category-icon">${catConfig.icon}</span>
                    <span>${cat}</span>
                </span>
            </td>
        `;

        months.forEach(m => {
            let spent = 0;
            state.transactions.forEach(t => {
                const tDate = new Date(t.date);
                if (t.type === 'expense' && t.category === cat && tDate.getMonth() === m.num && tDate.getFullYear() === m.year) {
                    spent += Number(t.amount);
                }
            });
            rowHTML += `<td>${spent > 0 ? formatCurrency(spent) : '<span class="text-muted small">-</span>'}</td>`;
        });

        tr.innerHTML = rowHTML;
        tbody.appendChild(tr);
    });
}

// ----------------------------------------------------
// DATABASE PORTABILITY METHODS (CSV & JSON)
// ----------------------------------------------------
function exportDatabaseJSON() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `aurafinance_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
    showToast('Database exported as JSON.', 'success');
}

function exportDatabaseCSV() {
    let csv = 'ID,Description,Amount,Type,Category,Date,Tags,Notes\r\n';
    
    state.transactions.forEach(t => {
        const id = `"${t.id}"`;
        const desc = `"${t.description.replace(/"/g, '""')}"`;
        const amt = t.amount;
        const type = `"${t.type}"`;
        const cat = `"${t.category}"`;
        const date = `"${t.date}"`;
        const tags = `"${t.tags.join(', ')}"`;
        const notes = `"${(t.notes || '').replace(/"/g, '""')}"`;

        csv += [id, desc, amt, type, cat, date, tags, notes].join(',') + '\r\n';
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `aurafinance_ledger_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast('Transactions exported as CSV.', 'success');
}

// ----------------------------------------------------
// ALERTS SYSTEM (TOASTS)
// ----------------------------------------------------
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let iconHTML = '';
    if (type === 'success') {
        iconHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
    } else if (type === 'error') {
        iconHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
    } else if (type === 'warning') {
        iconHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
    }

    toast.innerHTML = `
        <div class="toast-icon">${iconHTML}</div>
        <div class="toast-message">${escapeHTML(message)}</div>
    `;

    container.appendChild(toast);

    // Fade and slide removal timer
    setTimeout(() => {
        toast.classList.add('removing');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3500);
}

// ----------------------------------------------------
// UTILITY HELPERS
// ----------------------------------------------------
function escapeHTML(str) {
    if (!str) return '';
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}
