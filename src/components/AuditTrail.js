import React from 'react';
import './AuditTrail.css';

const AuditTrail = ({ auditTrail }) => {
  return (
    <div className="audit-trail-container">
      <h3>Web3 Audit Trail</h3>
      <div className="audit-trail-list">
        {auditTrail.map((item) => (
          <div key={item._id} className="audit-card">
            <div className="card-header">
              <span className="item-type">{item.itemType}</span>
              <span className="timestamp">{new Date(item.timestamp).toLocaleString()}</span>
            </div>
            <div className="card-body">
              <div className="weight">
                <span>Weight:</span>
                <span>{item.weight.toFixed(2)} kg</span>
              </div>
              <div className="transaction-hash">
                <span>Tx Hash:</span>
                <span className="hash">{item.mockTransactionHash}</span>
              </div>
            </div>
            <div className="card-footer">
              <span className="status-verified">Verified</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuditTrail;
