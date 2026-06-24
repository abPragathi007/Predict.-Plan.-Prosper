import React, { useEffect, useState } from 'react';

interface AIRecommendationProps {
  tag: string;
  message: string;
  action: string;
  agentTriggered: string;
}

const AIRecommendation: React.FC<AIRecommendationProps> = ({
  tag,
  message,
  action,
  agentTriggered,
}) => {
  const [thinking, setThinking] = useState(true);

  useEffect(() => {
    setThinking(true);
    const timer = setTimeout(() => setThinking(false), 900);
    return () => clearTimeout(timer);
  }, [tag]);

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
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 14,
        }}
      >
        {thinking ? (
          <>
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                style={{
                  width: 7,
                  height: 7,
                  background: '#C8962E',
                  borderRadius: '50%',
                  display: 'inline-block',
                  animation: `pulse 0.8s ${delay}ms infinite`,
                }}
              />
            ))}
            <span style={{ fontSize: 12, color: '#6b7280' }}>
              AI analysing patterns...
            </span>
          </>
        ) : (
          <span style={{ fontSize: 12, color: '#6b7280' }}>
            🤖 <strong style={{ color: '#1B3A6B' }}>{agentTriggered}</strong> fired
          </span>
        )}
      </div>

      {!thinking && (
        <div
          style={{
            background: 'linear-gradient(135deg, #1B3A6B 0%, #2a5298 100%)',
            borderRadius: 10,
            padding: 16,
          }}
        >
          <span
            style={{
              background: '#C8962E',
              color: '#fff',
              fontSize: 10,
              padding: '3px 10px',
              borderRadius: 20,
              display: 'inline-block',
              marginBottom: 10,
              fontWeight: 600,
            }}
          >
            {tag}
          </span>
          <p
            style={{
              color: '#fff',
              fontSize: 13,
              lineHeight: 1.6,
              marginBottom: 14,
            }}
          >
            {message}
          </p>
          <button
            style={{
              background: '#C8962E',
              color: '#fff',
              border: 'none',
              fontSize: 13,
              padding: '9px 0',
              borderRadius: 8,
              cursor: 'pointer',
              width: '100%',
              fontWeight: 600,
              letterSpacing: 0.3,
            }}
          >
            {action} →
          </button>
        </div>
      )}
    </div>
  );
};

export default AIRecommendation;
