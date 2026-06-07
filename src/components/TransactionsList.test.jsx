import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TransactionList } from './TransactionList';

vi.mock('axios'); 


describe ('Transaction list', () => {
  let transactionsList; 
  let onDelete; 
  let onEdit; 

  beforeEach(() => {
    transactionsList = [{
      transaction_id : 1, 
      date : "2026-06-07",
      type : "SAVINGS_RD",
      categoryName: "Investments",
      accountName: "Savings_RD",
      amount : 54, 
      description : null
    }]; 
    onDelete = vi.fn(); 
    onEdit = vi.fn(); 
  });

  it('displays the transaction details correctly', () => {
    render(<TransactionList transactions={transactionsList} onDelete={onDelete} onEdit={onEdit} />); 

    expect(
      screen.getByText('Investments')
    ).toBeInTheDocument(); 
  });  
})