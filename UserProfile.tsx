import React, { useContext } from 'react';

import { UserContext } from './UserContext';

const UserProfile: React.FC = () => {
    const context = useContext(UserContext);
    if (!context) return null;
    const { user } = context;
    return (
        <div style={{backgroundColor: 'lightgreen',padding: '20px'}}>
            <h2>User Profile</h2>
            {
                user ? (
                    <>
                        <p>아이디 : {user.userId}</p>
                        <p>이름 : {user.name}</p>

                    </>
                ) : (
                    <p>등록된 로그인 정보가 없습니다.</p>
                )
            }
        </div>
    )
}
export default UserProfile;
