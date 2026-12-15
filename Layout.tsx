import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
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
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: '#4caf50',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '8px',
        }}
      >
        <h1>ICT Pass 종료</h1>
        <div>
          <a href="/login" style={{ marginRight: '10px', color: 'white' }}>
            로그인
          </a>
          <Link to="/signup" style={{ color: 'white' }}>
            회원가입
          </Link>
        </div>
      </header>
      <Navbar/>

      <main>{children}</main>

      <footer
        style={{
          backgroundColor: '#4caf50',
          color: 'white',
          padding: '10px',
          borderRadius: '0 0 8px 8px',
          textAlign: 'center',
        }}
      >
        © 2026 Ict Password 종료
      </footer>
    </div>
  );
};

export default Layout;