import { useState } from 'react'; 
import { DataContext } from './DataContext';
import axios from 'axios'; 


export function DataProvider({ children }) {
  const [accounts, setAccounts] = useState(null); 
  const [categories, setCategories] = useState(null); 
  const [loading, setLoading] = useState(false); 

  const fetchAccounts = async () => {
    if(accounts) return; 
    setLoading(true); 
    const response = await axios.get('http://localhost:8085/api/accounts/?userId=1');
    setAccounts(response.data); 
    setLoading(false);
  };

  const fetchCategories = async () => {
    if(categories) return; 
    setLoading(true); 
    const response = await axios.get('http://localhost:8085/api/categories/?userId=1');
    setCategories(response.data); 
    setLoading(false);
  };

  return (
    <DataContext.Provider value= {{ accounts, categories, fetchAccounts, fetchCategories, loading }}> 
      {children} 
    </DataContext.Provider>
  );
}