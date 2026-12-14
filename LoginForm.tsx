import React, { useState, useContext } from 'react'
import { UserContext } from './UserContext';

const LoginForm: React.FC = () => {
    const [userId, setUserId] = useState<string>('');
    const [name, setName] = useState<string>('');
    const context = useContext(UserContext);
    if (!context) return null;
    const { user, login, logout } = context;
    const handleLogin = () => { 
        if (!userId.trim() || !name.trim()) {
            alert("아이디와 이름을 입력 하시오")
            return;
        }
        login({
            userId: userId.trim(),
            name: name.trim()
        })
    }
    return (
        <div style={{ backgroundColor: 'olive', padding: '20px' }}>
            <h2>Login Form</h2>
            {
                user ? (
                    <button onClick={logout}>로그아웃</button>
                ) : (
                    <>
                        <input type="text" value={userId}
                            onChange={e => setUserId(e.target.value)}
                            placeholder="아이디"
                        />

                        <input type="text" value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="이름"
                        />

                        <button onClick={handleLogin}>로그인</button>
                    </>
                )
            }

        </div>
    )
}

export default LoginForm