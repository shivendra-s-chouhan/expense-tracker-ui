import { useState } from 'react'; 
import { DataContext } from '../hooks/DataContext';
import { privateApi } from '../api/axiosConfig'; 


export function DataProvider({ children }) {
  const [accounts, setAccounts] = useState(null); 
  const [categories, setCategories] = useState(null); 
  const [loading, setLoading] = useState(false); 

  const fetchAccounts = async () => {
    if(accounts) return; 
    setLoading(true); 
    const response = await privateApi.get('http://localhost:8085/api/accounts/');
    setAccounts(response.data); 
    setLoading(false);
  };

  const fetchCategories = async () => {
    if(categories) return; 
    setLoading(true); 
    const response = await privateApi.get('http://localhost:8085/api/categories/');
    setCategories(response.data); 
    setLoading(false);
  };

  return (
    <DataContext.Provider value= {{ accounts, categories, fetchAccounts, fetchCategories, loading }}> 
      {children} 
    </DataContext.Provider>
  );
}