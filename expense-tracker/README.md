# 💰 Expense Tracker

A modern and responsive expense tracker application built with vanilla JavaScript, HTML, and CSS. Track your income and expenses, categorize transactions, and monitor your financial balance.

## Features

- ✅ Add income and expense transactions
- 📊 Real-time balance calculation
- 🏷️ Categorize transactions (Salary, Food, Transport, etc.)
- 🔍 Filter transactions by type (All, Income, Expense)
- 💾 Local storage persistence
- 🗑️ Delete individual or all transactions
- 📱 Fully responsive design
- 🎨 Modern and clean UI with gradient design

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, CSS Variables)
- Vanilla JavaScript (ES6+)
- Local Storage API

## Getting Started

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start tracking your expenses!

### Usage

1. **Add Transaction**: Fill in the description, amount, category, and select whether it's income or expense
2. **View Balance**: See your total balance, total income, and total expenses at the top
3. **Filter Transactions**: Use the dropdown to filter by transaction type
4. **Delete Transaction**: Click the "Delete" button on any transaction to remove it
5. **Clear All**: Click "Clear All" to remove all transactions

## Project Structure

```
expense-tracker/
│
├── index.html          # Main HTML file
├── styles.css          # Styling and layout
├── script.js           # Application logic and functionality
└── README.md           # Project documentation
```

## Features Breakdown

### Balance Display
- Shows total balance (income - expenses)
- Displays total income in green
- Displays total expenses in red

### Transaction Management
- Add new transactions with description, amount, and category
- Choose between income and expense types
- Delete individual transactions
- Clear all transactions at once

### Data Persistence
- All transactions are saved to browser's local storage
- Data persists even after closing the browser

### Filtering
- View all transactions
- Filter to show only income
- Filter to show only expenses

## Customization

You can easily customize the app by modifying the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --income-color: #2ecc71;
    --expense-color: #e74c3c;
    /* ... more variables */
}
```

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Future Enhancements

Potential features to add:
- [ ] Date picker for transactions
- [ ] Charts and graphs for visualization
- [ ] Export data to CSV
- [ ] Budget limits and alerts
- [ ] Monthly/yearly reports
- [ ] Dark mode toggle
- [ ] Multiple currency support
- [ ] Search functionality

## License

This project is open source and available for personal and educational use.

## Contributing

Feel free to fork this project and add your own features!

---

Made with ❤️ for learning and portfolio purposes
