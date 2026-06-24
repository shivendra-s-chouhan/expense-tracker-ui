// import { useState } from 'react'
import { Routes, Route } from 'react-router'
import { LoginPage } from './pages/LoginPage'
import { HomePage } from './pages/HomePage'
import { TransactionsPage } from './pages/TransactionsPage'
import { UserPage } from './pages/UserPage'
import { AccountsAndCategoriesPage } from './pages/AccountsAndCategoriesPage'
import './App.css'
import { DataProvider } from './components/DataProvider'
import { AuthProvider } from './components/AuthProvider'

function App() {

  return (
    <AuthProvider>
      <DataProvider>
        <Routes>
          <Route index element={<LoginPage />} />
          <Route path="home" element={<HomePage />} />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="profile" element={<UserPage />} />
          <Route path="accountsandcategories" element={<AccountsAndCategoriesPage />} />
        </Routes>
      </DataProvider>
    </AuthProvider>


  )
}

export default App
