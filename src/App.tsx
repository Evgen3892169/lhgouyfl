import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { ToastContainer } from './components/Toast';
import { Dashboard } from './pages/Dashboard';
import { Budget } from './pages/Budget';
import { Analytics } from './pages/Analytics';
import { Categories } from './pages/Categories';
import { useAppState } from './hooks/useAppState';
import { useToast } from './hooks/useToast';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const {
    state,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addCategory,
    updateCategory,
    deleteCategory,
    toggleTheme,
  } = useAppState();
  const { toasts, showToast, removeToast } = useToast();

  useEffect(() => {
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.theme]);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            transactions={state.transactions}
            onNavigate={setCurrentPage}
          />
        );
      case 'budget':
        return (
          <Budget
            transactions={state.transactions}
            categories={state.categories}
            onAddTransaction={addTransaction}
            onUpdateTransaction={updateTransaction}
            onDeleteTransaction={deleteTransaction}
            showToast={showToast}
          />
        );
      case 'analytics':
        return (
          <Analytics
            transactions={state.transactions}
            categories={state.categories}
          />
        );
      case 'categories':
        return (
          <Categories
            categories={state.categories}
            onAddCategory={addCategory}
            onUpdateCategory={updateCategory}
            onDeleteCategory={deleteCategory}
            showToast={showToast}
          />
        );
      default:
        return (
          <Dashboard
            transactions={state.transactions}
            onNavigate={setCurrentPage}
          />
        );
    }
  };

  return (
    <>
      <Layout
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        theme={state.theme}
        onToggleTheme={toggleTheme}
      >
        {renderPage()}
      </Layout>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  );
}

export default App;
