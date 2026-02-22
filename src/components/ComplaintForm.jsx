import React, { useState } from 'react';
import './ComplaintForm.css';

const ComplaintForm = () => {
  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    accountId: '',
    complaintText: '',
    preferredLanguage: 'en',
    urgencyLevel: 'normal'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call to backend NLP service
    try {
      const response = await fetch('http://127.0.0.1:8000/route', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
    complaintText: formData.complaintText,
  })
      });
      
      const result = await response.json();
      setSubmitStatus({
        success: true,
        category: result.category,
        confidence: result.confidence,
        assignedTeam: result.assignedTeam,
        // extractedEntities: result.entities
      });
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: 'Failed to process complaint. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

//   const extractEntities = (text) => {
//     // Frontend regex extraction for demo purposes
//     const accountIdPattern = /\b\d{10,12}\b/g;
//     const amountPattern = /(?:₹|Rs\.?|INR)\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/gi;
//     const phonePattern = /\b\d{10}\b/g;
    
//     return {
//       accountIds: text.match(accountIdPattern) || [],
//       amounts: text.match(amountPattern) || [],
//       phoneNumbers: text.match(phonePattern) || []
//     };
//   };

  return (
    <div className="complaint-container">
      <div className="complaint-card">
        <header className="complaint-header">
          <div className="header-icon">📞</div>
          <h1>Telecom Complaint Routing System</h1>
          <p>AI-powered complaint classification & routing</p>
        </header>

        <form onSubmit={handleSubmit} className="complaint-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="customerName">Customer Name</label>
              <input
                type="text"
                id="customerName"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Enter customer name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                pattern="[0-9]{10}"
                required
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="accountId">Account ID (Optional)</label>
              <input
                type="text"
                id="accountId"
                name="accountId"
                value={formData.accountId}
                onChange={handleChange}
                placeholder="10-12 digit account number"
                pattern="\d{10,12}"
              />
            </div>

            <div className="form-group">
              <label htmlFor="preferredLanguage">Preferred Language</label>
              <select
                id="preferredLanguage"
                name="preferredLanguage"
                value={formData.preferredLanguage}
                onChange={handleChange}
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="ta">Tamil</option>
                <option value="te">Telugu</option>
                <option value="mr">Marathi</option>
                <option value="bn">Bengali</option>
                <option value="gu">Gujarati</option>
                <option value="kn">Kannada</option>
                <option value="ml">Malayalam</option>
                <option value="pa">Punjabi</option>
              </select>
            </div>
          </div>

          <div className="form-group full-width">
            <label htmlFor="complaintText">Complaint Description</label>
            <textarea
              id="complaintText"
              name="complaintText"
              value={formData.complaintText}
              onChange={handleChange}
              placeholder="Describe your issue (supports English, Hinglish, or regional languages)&#10;Example: 'Mera internet 3 din se nahi chal raha hai' or 'My recharge of ₹199 failed'"
              rows={5}
              required
            />
            <span className="input-hint">
              💡 Tip: Include account numbers, recharge amounts, or specific dates for faster processing
            </span>
          </div>

          <div className="form-group full-width">
            <label>Urgency Level</label>
            <div className="urgency-options">
              <label className={`urgency-radio ${formData.urgencyLevel === 'low' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="urgencyLevel"
                  value="low"
                  checked={formData.urgencyLevel === 'low'}
                  onChange={handleChange}
                />
                <span className="radio-label">Low</span>
                <span className="radio-desc">General inquiry</span>
              </label>
              
              <label className={`urgency-radio ${formData.urgencyLevel === 'normal' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="urgencyLevel"
                  value="normal"
                  checked={formData.urgencyLevel === 'normal'}
                  onChange={handleChange}
                />
                <span className="radio-label">Normal</span>
                <span className="radio-desc">Service issue</span>
              </label>
              
              <label className={`urgency-radio ${formData.urgencyLevel === 'high' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="urgencyLevel"
                  value="high"
                  checked={formData.urgencyLevel === 'high'}
                  onChange={handleChange}
                />
                <span className="radio-label">High</span>
                <span className="radio-desc">No service</span>
              </label>
              
              <label className={`urgency-radio ${formData.urgencyLevel === 'critical' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="urgencyLevel"
                  value="critical"
                  checked={formData.urgencyLevel === 'critical'}
                  onChange={handleChange}
                />
                <span className="radio-label">Critical</span>
                <span className="radio-desc">Emergency</span>
              </label>
            </div>
          </div>

          <button 
            type="submit" 
            className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                Processing with NLP...
              </>
            ) : (
              <>
                <span>🚀</span>
                Route Complaint
              </>
            )}
          </button>
        </form>

        {submitStatus && (
          <div className={`result-panel ${submitStatus.success ? 'success' : 'error'}`}>
            {submitStatus.success ? (
              <>
                <div className="result-header">
                  <span className="result-icon">✅</span>
                  <h3>Complaint Classified Successfully</h3>
                </div>
                <div className="result-details">
                  <div className="detail-item">
                    <span className="detail-label">Category:</span>
                    <span className="detail-value category-badge">{submitStatus.category}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Confidence:</span>
                    <span className="detail-value">{submitStatus.confidence}%</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Assigned Team:</span>
                    <span className="detail-value team-badge">{submitStatus.assignedTeam}</span>
                  </div>
                  {/* {submitStatus.extractedEntities && (
                    <div className="entities-section">
                      <span className="detail-label">Extracted Information:</span>
                      <div className="entities-list">
                        {submitStatus.extractedEntities.accountIds?.map((id, idx) => (
                          <span key={idx} className="entity-tag">Account: {id}</span>
                        ))}
                        {submitStatus.extractedEntities.amounts?.map((amt, idx) => (
                          <span key={idx} className="entity-tag">Amount: {amt}</span>
                        ))}
                      </div>
                    </div>
                  )} */}
                </div>
              </>
            ) : (
              <div className="error-message">
                <span className="result-icon">❌</span>
                <p>{submitStatus.message}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="features-bar">
        <div className="feature-item">
          <span>🤖</span>
          <p>mBERT/XLM-R Powered</p>
        </div>
        <div className="feature-item">
          <span>🌐</span>
          <p>10+ Languages</p>
        </div>
        <div className="feature-item">
          <span>⚡</span>
          <p>Real-time NER</p>
        </div>
        <div className="feature-item">
          <span>🎯</span>
          <p>Smart Routing</p>
        </div>
      </div>
    </div>
  );
};

export default ComplaintForm;