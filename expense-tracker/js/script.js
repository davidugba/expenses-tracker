// Get DOM elements
const transactionForm = document.getElementById('transaction-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const categorySelect = document.getElementById('category');
const transactionList = document.getElementById('transaction-list');
const balanceElement = document.getElementById('balance');
const incomeElement = document.getElementById('income');
const expenseElement = document.getElementById('expense');
const clearAllBtn = document.getElementById('clear-all');
const filterType = document.getElementById('filter-type');
const emptyState = document.getElementById('empty-state');

// Initialize transactions array
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// Initialize the app
function init() {
    updateUI();
    updateStats();
}

// Add transaction
function addTransaction(e) {
    e.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categorySelect.value;
    const type = document.querySelector('input[name="type"]:checked').value;

    if (description === '' || isNaN(amount) || category === '') {
        alert('Please fill in all fields');
        return;
    }

    const transaction = {
        id: generateID(),
        description,
        amount,
        category,
        type,
        date: new Date().toISOString()
    };

    transactions.push(transaction);
    saveToLocalStorage();
    updateUI();
    updateStats();

    // Reset form
    transactionForm.reset();
}

// Generate unique ID
function generateID() {
    return Math.floor(Math.random() * 1000000000);
}

// Delete transaction
function deleteTransaction(id) {
    if (confirm('Are you sure you want to delete this transaction?')) {
        transactions = transactions.filter(transaction => transaction.id !== id);
        saveToLocalStorage();
        updateUI();
        updateStats();
    }
}

// Clear all transactions
function clearAllTransactions() {
    if (confirm('Are you sure you want to delete all transactions? This cannot be undone.')) {
        transactions = [];
        saveToLocalStorage();
        updateUI();
        updateStats();
    }
}

// Update UI
function updateUI() {
    transactionList.innerHTML = '';

    const filterValue = filterType.value;
    const filteredTransactions = transactions.filter(transaction => {
        if (filterValue === 'all') return true;
        return transaction.type === filterValue;
    });

    if (filteredTransactions.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    // Sort by date (newest first)
    filteredTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));

    filteredTransactions.forEach(transaction => {
        const listItem = document.createElement('li');
        listItem.classList.add('transaction-item', transaction.type);

        const sign = transaction.type === 'income' ? '+' : '-';

        listItem.innerHTML = `
            <div class="transaction-details">
                <div class="transaction-description">${transaction.description}</div>
                <div class="transaction-category">${transaction.category}</div>
            </div>
            <span class="transaction-amount">${sign}$${Math.abs(transaction.amount).toFixed(2)}</span>
            <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">Delete</button>
        `;

        transactionList.appendChild(listItem);
    });
}

// Update statistics
function updateStats() {
    const income = transactions
        .filter(transaction => transaction.type === 'income')
        .reduce((total, transaction) => total + transaction.amount, 0);

    const expense = transactions
        .filter(transaction => transaction.type === 'expense')
        .reduce((total, transaction) => total + transaction.amount, 0);

    const balance = income - expense;

    balanceElement.textContent = `$${balance.toFixed(2)}`;
    incomeElement.textContent = `$${income.toFixed(2)}`;
    expenseElement.textContent = `$${expense.toFixed(2)}`;

    // Update balance color based on positive or negative
    if (balance >= 0) {
        balanceElement.style.color = 'var(--primary-color)';
    } else {
        balanceElement.style.color = 'var(--expense-color)';
    }
}

// Save to localStorage
function saveToLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Event listeners
transactionForm.addEventListener('submit', addTransaction);
clearAllBtn.addEventListener('click', clearAllTransactions);
filterType.addEventListener('change', updateUI);

// Initialize app on load
init();
