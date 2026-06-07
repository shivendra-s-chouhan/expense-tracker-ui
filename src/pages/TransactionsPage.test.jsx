import userEvent from '@testing-library/user-event';
import { it, expect, describe } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TransactionsPage } from './TransactionsPage';
import { DataContext } from '../components/DataContext';
import { MemoryRouter } from 'react-router-dom';

describe ('Transacitons Page', () => {  
  it('opens the add transaction form', async () => {
    render(
      <MemoryRouter>
        <DataContext.Provider value={{accounts:[{id:1,name:'Acct'}], categories:[{id:1,name:'Cat'}], fetchAccounts:() => {}, fetchCategories:() => {}, loading:false}}>
          <TransactionsPage />
        </DataContext.Provider>
      </MemoryRouter>
    ); 
    const user = userEvent.setup(); 
    const createButton = screen.getByTestId('create-button'); 
    await user.click(createButton); 
    expect(
      screen.getByText('Add New Transaction')
    ).toBeInTheDocument();
  })
})