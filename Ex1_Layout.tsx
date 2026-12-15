import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Ex1_Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
        border: '2px solid #ddd',
        borderRadius: '8px',
      }}
    >
      <header
        style={{
          backgroundColor: '#4caf50',
          color: 'white',
          padding: '10px',
          borderRadius: '8px 8px 0 0',
        }}
      >
        <h1>ICT Password 종료</h1>
      </header>
      <main>{children}</main>
      <footer
        style={{
          backgroundColor: '#4caf50',
          color: 'white',
          padding: '10px',
          borderRadius: '0 0 8px 8px',
          textAlign: 'center',
        }}
      ></footer>
    </div>
  );
};

export default Ex1_Layout;