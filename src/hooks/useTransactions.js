import axios from 'axios';
import { useState, useCallback } from 'react';

export function useTransaactions(){
  const [transactions,setTransactions] = useState([]);
  const getTransactionsData = useCallback (async () => {
    try{
      const response = await axios.get('http://localhost:8085/api/transactions/?userId=1');
      console.log(response.data);
      setTransactions(response.data);
    } catch(error){
      console.error("Error fetching transactions:",error);
    } 
  },[]);
  return {transactions, getTransactionsData};
} 