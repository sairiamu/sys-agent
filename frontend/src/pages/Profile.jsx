// import React from 'react'

function Profile() {
  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">Profile</h1>
        <p className="page__subtitle">Manage your account settings and preferences.</p>
      </div>
      <div className="page__content">
        <div className="card">
          <h2>Account Information</h2>
          <p>Update your profile details and security settings.</p>
          <div className="card__actions">
            <button className="button button--primary">Edit Profile</button>
            <button className="button button--secondary">Change Password</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile