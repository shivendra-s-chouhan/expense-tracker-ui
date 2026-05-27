import './AccountsAndCategoriesPage.css';
import { Link } from 'react-router';
import { useEffect } from 'react'; 
import { useSharedData } from '../components/DataContext';

/*
const sampleData = {
  accounts: [
    { name: 'Checking', balance: 1234.56 },
    { name: 'Savings', balance: 7890.12 },
  ],
  categories: [
    { name: 'Groceries' },
    { name: 'Utilities' },
    { name: 'Entertainment' },
  ],
};
*/

export function AccountsAndCategoriesPage() {

  const {accounts, categories, fetchAccounts, fetchCategories, loading} = useSharedData(); 

  useEffect(() => {
    fetchAccounts(); 
    fetchCategories(); 
  },[]);
  if(loading || !accounts || !categories) return <p>Loanding...</p>;
  return (
    <div className="accounts-categories-container">
      <Link to="/home" className="home-link accounts-home-link">Home</Link>
      <section className="section-container">
        <div className="section-header">
          <h1>Accounts</h1>
          <button className="create-button">Create Account</button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {accounts?.map((account, index) => (
              <tr key={index}>
                <td>{account.name}</td>
                <td>{account.balance.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="section-container">
        <div className="section-header">
          <h1>Categories</h1>
          <button className="create-button">Create Category</button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
            </tr>
          </thead>
          <tbody>
            {categories?.map((category, index) => (
              <tr key={index}>
                <td>{category.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
