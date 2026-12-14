import React, { useContext } from 'react'
import { UserContext } from './UserContext';
const UserHeader: React.FC = () => {
  const context = useContext(UserContext);
  if (!context) return null;
  const { user } = context;
  return (
    <div style={{ backgroundColor: 'olive', padding: '20px' }}>
      <h1>My Password Service</h1>
      <h3>
        {
          user?`${user.name}님 환영합니다.`:'로그인이 필요해요!'
        }
      </h3>
    </div>
  )
}

export default UserHeader
