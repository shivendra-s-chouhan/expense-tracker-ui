import './UserPage.css'
import { Link } from 'react-router'
import { useAuth } from '../hooks/AuthContext';
import { Navbar } from '../components/Navbar';

export function UserPage() {
  const {userProfile, loadingProfile} = useAuth(); 
  if(loadingProfile || !userProfile){
    return <div>Loading profile details</div>
  }
  return (
    <div className="user-page-container">
      <div className="user-page-header">
        <div className="page-header-start">
          <Link to="/home" className="home-link">Home</Link>
          <h1>My Profile</h1>
          <Navbar></Navbar>
        </div>
        <button className="edit-button">Edit Details</button>
      </div>

      <div className="user-details-grid">
        <section className="details-section">
          <h2>Basic Information</h2>
          <div className="detail-item"><strong>Name:</strong> <span>{userProfile.name}</span></div>
          <div className="detail-item"><strong>Username:</strong> <span>{userProfile.username}</span></div>
          <div className="detail-item"><strong>Email:</strong> <span>{userProfile.email}</span></div>
          <div className="detail-item"><strong>Phone:</strong> <span>{userProfile.phone}</span></div>
          <div className="detail-item"><strong>Website:</strong> <span>{userProfile.website}</span></div>
        </section>

        <section className="details-section">
          <h2>Address</h2>
          <div className="detail-item"><strong>Street:</strong> <span>{userProfile.address.street}</span></div>
          <div className="detail-item"><strong>Suite:</strong> <span>{userProfile.address.suite}</span></div>
          <div className="detail-item"><strong>City:</strong> <span>{userProfile.address.city}</span></div>
          <div className="detail-item"><strong>Zipcode:</strong> <span>{userProfile.address.zipcode}</span></div>
          <div className="detail-item">
            <strong>Geo:</strong> 
            <span>Lat: {userProfile.address.geo.lat}, Lng: {userProfile.address.geo.long}</span>
          </div>
        </section>
      </div>
    </div>
  )
}
