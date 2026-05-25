import { createContext, useContext } from 'react'; 

export const DataContext = createContext(null); 

export const useSharedData = () => {
  const context = useContext(DataContext); 
  if(!context) {
    throw new Error('useSharedData must be used within a DataProvider'); 
  }
  return context; 
}