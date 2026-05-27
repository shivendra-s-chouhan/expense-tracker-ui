import './TransactionsPage.css'
import { Link } from 'react-router'
import axios from 'axios'; 
import { useState, useEffect } from 'react'; 

export function TransactionsPage() {
  const [transactions, setTransactions ] = useState([]); 

  useEffect( () => {
      const getTransactsionsData = async () => {
        const response = await axios.get('http://localhost:8085/api/transactions/?userId=1');
        setTransactions(response.data); 
      }
      getTransactsionsData();
    }, []);
/*
  const sampleTransactions = [
    {
      date: '2026-05-01',
      type: 'Expense',
      description: 'Groceries',
      category: 'Food',
      account: 'Credit Card',
      amount: '-$50.00',
    },
    {
      date: '2026-05-02',
      type: 'Income',
      description: 'Salary',
      category: 'Job',
      account: 'Bank Account',
      amount: '+$2000.00',
    },
    {
      date: '2026-05-03',
      type: 'Expense',
      description: 'Electricity Bill',
      category: 'Utilities',
      account: 'Bank Account',
      amount: '-$100.00',
    },
  ];
*/
  return (
    <div className="transactions-container">
      <div className="transactions-header">
        <div className="page-header-start">
          <Link to="/home" className="home-link">Home</Link>
          <h1>Transactions</h1>
        </div>
        <button className="create-button">Create</button>
      </div>

      <table className="transactions-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Description</th>
            <th>Category_Id</th>
            <th>Account_Id</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction, index) => (
            <tr key={index}>
              <td>{transaction.date}</td>
              <td>{transaction.type}</td>
              <td>{transaction.description}</td>
              <td>{transaction.categoryId}</td>
              <td>{transaction.accountId}</td>
              <td>{transaction.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}