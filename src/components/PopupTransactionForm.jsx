import '../pages/TransactionsPage.css';
import { privateApi } from '../api/axiosConfig';
import { useState, useEffect } from 'react';
import { useSharedData } from '../hooks/DataContext';

export function PopupTransactionForm({onClose, onTransactionAdded, editData}) {

  const isEditing = editData; 

  const [formData, setFormData] = useState({
      id: editData?.transaction_id || '',
      userId: editData?.userId || '1',
      amount: editData?.amount || '', 
      type: editData?.type || '',
      accountId: editData?.accountId || '', 
      categoryId: editData?.categoryId || '',
      date: editData?.date || ''
    });
  const {accounts, categories, fetchAccounts, fetchCategories, loading} = useSharedData(); 

  useEffect(() => {
      fetchAccounts(); 
      fetchCategories(); 
    },[]);

  const handleInputChange = (e) => {
    const {name, value} = e.target; 
    setFormData((prevData) =>  ({
      ...prevData, 
      [name]: value
    }));
  };

  // ...existing code...

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    // Build payload here to capture latest formData and coerce numeric fields
    const payload = {
      // id will be set by server if creating a transaction
      id : editData?.transaction_id || null,
      date: formData.date || null,
      accountId: formData.accountId ? parseInt(formData.accountId, 10) : null,
      categoryId: formData.categoryId ? parseInt(formData.categoryId, 10) : null,
      userId: formData.userId ? parseInt(formData.userId, 10) : null,
      type: formData.type || null,
      amount: formData.amount ? parseFloat(formData.amount) : 0.0
    };

    try {
      let response; 
      if(isEditing){
        console.log('editing existing txn')
        response = await privateApi.put(`http://localhost:8085/api/transactions/${editData.transaction_id}`, payload);
        alert('Transaction saved successfully!');
        onTransactionAdded(); 
        onClose();
      } else {
        console.log('creating new txn');
        console.log('payload is', payload);
        response = await privateApi.post('http://localhost:8085/api/transactions', payload, {
          headers: {
            'Content-Type': 'application/json'
          }
        });
        const data = response.data; 
        alert('Transaction saved successfully!');
        onTransactionAdded(); 
        onClose();
        console.log('Server Response:', data); 
      }
      
    } catch (error){
      console.error('Submission failed:', error?.response || error);
      alert('Failed to save transaction');
    }
  }

  if(loading || !accounts || !categories) return <p className="popup-overlay" >Loanding...</p>;
  return (
    <>
    {(
        <div 
          className="popup-overlay"
          onClick={(e) => {
          
          if (e.target === e.currentTarget) {
            console.log(`clicked on overlay, ${onClose}` )
            onClose(); 
            }
          }}
        >
          <div className="popup-box">
            <h2>{isEditing ? 'Edit Transaction' : 'Add New Transaction'}</h2>
            {/* Form */}
            <form onSubmit={handleSubmit} className="transaction-form">

              {/* Date Input */}
              <div className="form-group">
                <label>Date:</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Amount Input */}
              <div className="form-group">
                <label>Amount:</label>
                <input
                  type="number"
                  step="0.01"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Type Input */}
              <div className="form-group">
                <label>Type :</label>
                <select
                  name="type"
                  placeholder="e.g., Chase Checking"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                > 
                  <option value="">-- Select Type --</option>
                  <option value="INCOME">Income</option>
                  <option value="EXPENSE">Expense</option>
                  <option value="SAVINGS_FD">SAVINGS_FD</option>
                  <option value="SAVINGS_RD">SAVINGS_RD</option>
                  <option value="SAVINGS_STOCKS">SAVINGS_STOCKS</option>
                </select>
              </div>

              {/* Account Input */}
              <div className="form-group">
                <label>Account :</label>
                <select
                  name="accountId"
                  placeholder="e.g., Chase Checking"
                  value={formData.accountId}
                  onChange={handleInputChange}
                  required
                > 
                  <option value="">-- Select Account --</option>
                  {accounts?.map((account) => (
                    <option key={account.id} value={account.id}>
                      {account.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Dropdown */}
              <div className="form-group">
                <label>Category:</label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">-- Select Category --</option>
                  {categories?.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  {isEditing ? 'Update' : 'Submit'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}