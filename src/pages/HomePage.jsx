import './HomePage.css'
import { Link } from 'react-router'
import { Navbar } from '../components/Navbar'

const navItems = [
  { to: '/transactions', label: 'Transactions', description: 'View and manage your transactions' },
  { to: '/profile', label: 'Profile', description: 'View and edit your account details' },
  { to: '/accountsandcategories', label: 'Accounts & Categories', description: 'Manage accounts and spending categories' },
]

export function HomePage() {
  
  return (
    <div className="home-page">
      <header className="home-page-header">
        <h1>Expense Tracker</h1>
        <p className="home-page-subtitle">Choose where you want to go</p>
        <Navbar></Navbar>
      </header>

      <nav className="home-nav" aria-label="Main">
        <ul className="home-nav-list">
          {navItems.map(({ to, label, description }) => (
            <li key={to}>
              <Link to={to} className="home-nav-link">
                <span className="home-nav-link-title">{label}</span>
                <span className="home-nav-link-desc">{description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
