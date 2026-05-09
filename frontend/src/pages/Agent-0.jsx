//import React from 'react'

function Agent() {
  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">Agent-0</h1>
        <p className="page__subtitle">Interact with our AI agent for intelligent assistance.</p>
      </div>
      <div className="page__content">
        <div className="card">
          <h2>Chat with Agent</h2>
          <p>Ask questions and get AI-powered responses based on your documents.</p>
          <div className="card__actions">
            <button className="button button--primary">Start Chat</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Agent