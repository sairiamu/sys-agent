// import React from 'react'

function UploadedFiles() {
  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">Uploaded Files</h1>
        <p className="page__subtitle">Manage your uploaded documents and files.</p>
      </div>
      <div className="page__content">
        <div className="card">
          <h2>Your Files</h2>
          <p>View and organize your uploaded documents.</p>
          <div className="card__actions">
            <button className="button button--primary">Upload New</button>
            <button className="button button--secondary">Browse Files</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UploadedFiles