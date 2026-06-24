import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav
      style={{
        background: '#1B3A6B',
        padding: '14px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          background: '#C8962E',
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: 13,
          color: '#fff',
          letterSpacing: 0.5,
        }}
      >
        SBI
      </div>
      <span style={{ color: '#fff', fontSize: 16, fontWeight: 600 }}>
        Life Navigator AI
      </span>
      <span
        style={{
          marginLeft: 'auto',
          background: 'rgba(200,150,46,0.2)',
          border: '1px solid #C8962E',
          color: '#C8962E',
          fontSize: 11,
          padding: '3px 12px',
          borderRadius: 20,
          fontWeight: 500,
        }}
      >
        ● Live Demo
      </span>
    </nav>
  );
};

export default Navbar;
