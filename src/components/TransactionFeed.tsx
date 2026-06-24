import React from 'react';
import { Transaction } from '../types';

interface TransactionFeedProps {
  transactions: Transaction[];
}

const TransactionFeed: React.FC<TransactionFeedProps> = ({ transactions }) => {
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #e5e7eb',
        borderRadius: 12,
        padding: 16,
        flex: 1,
      }}
    >
      <h3
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: '#6b7280',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          marginBottom: 14,
        }}
      >
        📋 Transaction Feed
      </h3>

      {transactions.map((txn, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '9px 0',
            borderBottom: i < transactions.length - 1 ? '1px solid #f3f4f6' : 'none',
          }}
        >
          <div>
            <div style={{ fontSize: 13, color: '#111827', fontWeight: 500 }}>
              {txn.name}
            </div>
            <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>
              {txn.category}
            </div>
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: txn.type === 'credit' ? '#16a34a' : '#dc2626',
            }}
          >
            {txn.amount}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionFeed;
