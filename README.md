# Budget Manager - Personal Finance Tracker

A modern, production-ready personal budget management application built with React, TypeScript, and Tailwind CSS. Track your income and expenses with beautiful visualizations and comprehensive analytics.

## ✨ Features

### 📊 Dashboard
- **Current Balance Overview** - Large, easy-to-read balance display (green for positive, red for negative)
- **Monthly Income & Expenses Cards** - Quick summary of current month's financial activity
- **Income vs Expenses Chart** - Visual comparison with line chart
- **Recent Transactions** - Quick access to latest 5 transactions
- **Quick Action Button** - Add transaction directly from dashboard

### 💰 Budget Management
- **Add Transactions** with:
  - Type selector (Income/Expense)
  - Amount input with decimal support
  - Category dropdown (filtered by type)
  - Date picker
  - Optional comment field
  - Recurring transaction toggle (weekly/monthly)
- **Transaction List** with:
  - Search functionality
  - Filter by type (Income/Expense/All)
  - Sort by date or amount
  - Edit and delete capabilities
- **Confirmation Dialogs** - Prevent accidental deletions

### 📈 Analytics
- **Expense Distribution** - Beautiful pie chart showing category breakdown
- **Balance Dynamics** - Line chart showing cumulative balance over time
- **Period Filters** - View data for Month/3 Months/Year
- **Top 3 Categories** - Highlighted with progress bars and limit tracking
- **Category Budget Limits** - Visual indicators when approaching or exceeding limits
- **Complete Breakdown** - Detailed list of all expense categories with percentages

### 🏷️ Categories
- **Pre-loaded Categories** - 13 default categories (4 income, 9 expense)
- **Add/Edit/Delete** - Full category management
- **Color Picker** - 13 preset colors for easy visual identification
- **Monthly Limits** - Set spending limits for expense categories
- **Type Separation** - Organized view of income vs expense categories

### 🎨 UI/UX Features
- **Dark/Light Theme** - Toggle between themes with persistence
- **Mobile-First Design** - Fully responsive layout
- **Bottom Navigation** (Mobile) - Easy thumb-friendly navigation
- **Side Navigation** (Desktop) - Professional desktop experience
- **Toast Notifications** - Success/error feedback for all actions
- **Smooth Animations** - Professional slide-in animations
- **Clean Typography** - Large, readable numbers and text
- **Professional Design** - Modern SaaS-style interface

## 🛠️ Tech Stack

- **React 19** - Modern React with hooks
- **TypeScript** - Full type safety
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling with dark mode
- **Recharts** - Beautiful, responsive charts
- **Lucide React** - Modern icon library
- **date-fns** - Lightweight date utilities
- **localStorage** - Client-side data persistence

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Usage

### First Launch
The app comes pre-loaded with 13 default categories:
- **Income**: Salary, Freelance, Investments, Other Income
- **Expense**: Food & Dining, Transportation, Housing, Utilities, Entertainment, Shopping, Healthcare, Education, Other Expenses

### Adding Your First Transaction
1. Navigate to **Budget** page
2. Click **Add Transaction**
3. Select type (Income/Expense)
4. Enter amount and select category
5. Choose date and add optional comment
6. Toggle recurring if needed
7. Click **Add Transaction**

### Setting Budget Limits
1. Navigate to **Categories** page
2. Click edit on an expense category
3. Enter a monthly limit amount
4. Save changes
5. View progress in Analytics page

### Viewing Analytics
1. Navigate to **Analytics** page
2. Select period (Month/3 Months/Year)
3. View pie chart for expense distribution
4. Check balance dynamics over time
5. Monitor top spending categories

## 📱 Responsive Design

- **Mobile** (< 768px): Bottom tab navigation, stacked cards, optimized charts
- **Tablet** (768px - 1024px): Side navigation appears, 2-column grid
- **Desktop** (> 1024px): Full side navigation, 4-column grid, expanded charts

## 💾 Data Persistence

All data is stored in browser's localStorage:
- Transactions
- Categories
- Theme preference

Data persists across sessions and page refreshes. To reset, clear browser data or add a reset function.

## 🎨 Theme Support

Toggle between light and dark themes using the sun/moon icon in the header. Theme preference is automatically saved and restored on next visit.

## 🔄 Recurring Transactions

Mark transactions as recurring (weekly/monthly) for automatic tracking of regular income or expenses like:
- Salary (monthly income)
- Rent (monthly expense)
- Subscriptions (monthly expense)
- Freelance gigs (weekly income)

## 📊 Category Limits

Set monthly spending limits for expense categories:
- Visual progress bars in Analytics
- Color-coded warnings (green < 80%, yellow 80-100%, red > 100%)
- Track overspending in real-time

## 🏗️ Project Structure

```
src/
├── components/       # Reusable components
│   ├── Layout.tsx    # Main layout with navigation
│   └── Toast.tsx     # Toast notification system
├── pages/            # Main page components
│   ├── Dashboard.tsx # Dashboard page
│   ├── Budget.tsx    # Budget management page
│   ├── Analytics.tsx # Analytics page
│   └── Categories.tsx # Category management page
├── hooks/            # Custom React hooks
│   ├── useAppState.ts # Main app state management
│   └── useToast.ts   # Toast notification hook
├── utils/            # Utility functions
│   ├── storage.ts    # localStorage operations
│   └── calculations.ts # Financial calculations
├── types/            # TypeScript type definitions
│   └── index.ts      # All app types
├── App.tsx           # Main app component
└── main.tsx          # App entry point
```

## 🔐 Privacy

All data is stored locally in your browser. No data is sent to any server. Your financial information stays completely private on your device.

## 🌟 Future Enhancements

Potential features for future versions:
- Export data to CSV/PDF
- Import transactions from CSV
- Multiple currency support
- Budget goals and targets
- Spending insights and recommendations
- Data backup and restore
- Multi-device sync (with backend)
- Budget planning wizard

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

This is an MVP project. Feel free to fork and customize for your needs!

## 💡 Tips

- Set realistic category limits to track spending
- Review Analytics regularly to identify spending patterns
- Use comments to add context to transactions
- Mark recurring expenses to track monthly obligations
- Toggle dark mode for comfortable nighttime budgeting

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
