import { useState, useCallback } from 'react';
import { privateApi } from '../api/axiosConfig';

export function useTransaactions(){
  const [transactions,setTransactions] = useState([]);
  const getTransactionsData = useCallback (async () => {
    try{
      const response = await privateApi.get('http://localhost:8085/api/transactions/');
      console.log(response.data);
      setTransactions(response.data);
    } catch(error){
      console.error("Error fetching transactions:",error);
    } 
  },[]);
  return {transactions, getTransactionsData};
} 