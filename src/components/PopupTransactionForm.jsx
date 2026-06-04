import '../pages/TransactionsPage.css';
import axios from 'axios';
import { useState } from 'react';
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
        response = await axios.put(`http://localhost:8085/api/transactions/${editData.transaction_id}`, payload);
        alert('Transaction saved successfully!');
        onTransactionAdded(); 
        onClose();
      } else {
        console.log('creating new txn');
        console.log('payload is', payload);
        response = await axios.post('http://localhost:8085/api/transactions', payload, {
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
  return (
    <>
    {(
        <div 
          className="popup-overlay"
          onClick={(e) => {
          
          if (e.target === e.currentTarget) {
            console.log(`clicked on overlay, ${onClose}` )
            onClose(); // Or whatever your close function prop is named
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
                  <option value="4">Savings</option>
                  <option value="5">Entertainment</option>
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
                  <option value="1">Food & Dining</option>
                  <option value="2">Rent & Housing</option>
                  <option value="3">Entertainment</option>
                  <option value="4">Utilities</option>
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