import './UserPage.css'
import { Link } from 'react-router'

export function UserPage() {
  return (
    <div className="user-page-container">
      <div className="user-page-header">
        <div className="page-header-start">
          <Link to="/home" className="home-link">Home</Link>
          <h1>My Profile</h1>
        </div>
        <button className="edit-button">Edit Details</button>
      </div>

      <div className="user-details-grid">
        <section className="details-section">
          <h2>Basic Information</h2>
          <div className="detail-item"><strong>Name:</strong> <span>John Doe</span></div>
          <div className="detail-item"><strong>Username:</strong> <span>johndoe</span></div>
          <div className="detail-item"><strong>Email:</strong> <span>john@example.com</span></div>
          <div className="detail-item"><strong>Phone:</strong> <span>1-770-736-8031</span></div>
          <div className="detail-item"><strong>Website:</strong> <span>hildegard.org</span></div>
        </section>

        <section className="details-section">
          <h2>Address</h2>
          <div className="detail-item"><strong>Street:</strong> <span>Kulas Light</span></div>
          <div className="detail-item"><strong>Suite:</strong> <span>Apt. 556</span></div>
          <div className="detail-item"><strong>City:</strong> <span>Gwenborough</span></div>
          <div className="detail-item"><strong>Zipcode:</strong> <span>92998-3874</span></div>
          <div className="detail-item">
            <strong>Geo:</strong> 
            <span>Lat: -37.3159, Lng: 81.1496</span>
          </div>
        </section>

        <section className="details-section">
          <h2>Company</h2>
          <div className="detail-item"><strong>Company Name:</strong> <span>Romaguera-Crona</span></div>
          <div className="detail-item">
            <strong>Catch Phrase:</strong> 
            <span>Multi-layered client-server neural-net</span>
          </div>
          <div className="detail-item">
            <strong>BS:</strong> 
            <span>harness real-time e-markets</span>
          </div>
        </section>
      </div>
    </div>
  )
}
