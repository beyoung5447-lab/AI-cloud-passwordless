import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import style from './navbar.module.css';

const commonLinkClass = 'nav-link';

const Navbar: React.FC = () => {
  return (
    // <nav style={{marginTop:'10px'}}>
    //   <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
    //   <Link to="/board" style={{ marginRight: '10px' }}>게시판</Link>
    //  <Link to="/gallery" style={{ marginRight: '10px' }}>갤러리</Link>
    //  <Link to="/chart" style={{ marginRight: '10px' }}>차트</Link>
    // <Link to="/community" style={{ marginRight: '10px' }}>커뮤니티</Link>
    //  <Link to="/diary">일기장</Link>
    // </nav>
    <nav className={style.navbar}>
      <NavLink to="/" className={commonLinkClass}>Home</NavLink>
      <NavLink to="/board" className={commonLinkClass}>게시판</NavLink>
      <NavLink to="/gallery" className={commonLinkClass}>갤러리</NavLink>
      <NavLink to="/chart" className={commonLinkClass}>차트</NavLink>
      <NavLink to="/community" className={commonLinkClass}>커뮤니티</NavLink>
      <NavLink to="/diary" className={commonLinkClass}>일기장</NavLink>
          <NavLink to="/local1" className={commonLinkClass}>local1은 스토리지 입력</NavLink>
              <NavLink to="/local2" className={commonLinkClass}>스토리지 출력</NavLink>
    </nav>
  );
};

export default Navbar;