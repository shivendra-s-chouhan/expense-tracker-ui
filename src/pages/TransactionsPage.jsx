import './TransactionsPage.css'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react';
import { PopupTransactionForm } from '../components/PopupTransactionForm';
import { TransactionList } from '../components/TransactionList';
import { useTransaactions } from '../hooks/useTransactions';
import { privateApi } from '../api/axiosConfig';
import { Navbar } from '../components/Navbar';

export function TransactionsPage() {
  const {transactions, getTransactionsData} = useTransaactions();
  const [isOpen, setIsOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null); 

  const openPopup = () => setIsOpen(true);
  const closePopup = () => setIsOpen(false);    

  useEffect(() => { 
    getTransactionsData();
  }, [getTransactionsData]);

  const deleteTransaction = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this transaction"); 
    if(!confirmDelete) return; 

    try{
      await privateApi.delete(`http://localhost:8085/api/transactions/${id}`);

      alert("Transaction deleted successfully!"); 
      getTransactionsData(); 
    } catch (error) {
      console.error("Failed to delete transaction: ", error);
      alert("Error deleting transaction."); 
    }
  };

  const handleEditClick = (transaction) => {
    setEditingTransaction(transaction); 
    openPopup(); 
  }

  const handleCreateNewClick = () => {
    setEditingTransaction(null); 
    openPopup(); 
  }

  return (
    <div className="transactions-container">
      <div className="transactions-header">
        <div className="page-header-start">
          <Link to="/home" className="home-link">Home</Link>
          <Navbar></Navbar>
          <h1>Transactions</h1>
        </div>
        <button className="create-button" data-testid='create-button' onClick = {handleCreateNewClick}>Create</button>
      </div>


      {isOpen && (
        <PopupTransactionForm onClose={closePopup} onTransactionAdded={getTransactionsData} editData={editingTransaction}>
          
        </PopupTransactionForm>
      )}
      <TransactionList transactions = {transactions} onDelete = {deleteTransaction} onEdit={handleEditClick} /> 
    </div>
  );
}