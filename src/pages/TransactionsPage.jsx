import './TransactionsPage.css'
import { Link } from 'react-router'
import { useState, useEffect } from 'react';
import { PopupTransactionForm } from '../components/PopupTransactionForm';
import { TransactionList } from '../components/TransactionsList';
import { useTransaactions } from '../hooks/useTransactions';

export function TransactionsPage() {
  const {transactions, getTransactionsData} = useTransaactions();
  const [isOpen, setIsOpen] = useState(false);

  const openPopup = () => setIsOpen(true);
  const closePopup = () => setIsOpen(false);    

  useEffect(() => {
    getTransactionsData();
  }, [getTransactionsData]);

  return (
    <div className="transactions-container">
      <div className="transactions-header">
        <div className="page-header-start">
          <Link to="/home" className="home-link">Home</Link>
          <h1>Transactions</h1>
        </div>
        <button className="create-button" onClick = {openPopup}>Create</button>
      </div>


      {isOpen && (
        <PopupTransactionForm onClose={closePopup} onTransactionAdded={getTransactionsData}>
          
        </PopupTransactionForm>
      )}
      <TransactionList transactions = {transactions} /> 
    </div>
  );
}