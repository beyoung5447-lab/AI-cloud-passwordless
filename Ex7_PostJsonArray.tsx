import React, { useState } from 'react';
import axios from 'axios';
import { MyMember } from './MyMember';

const Ex7_PostJsonArray: React.FC = () => {
    const [members] = useState<MyMember[]>([
        {
            id: 1,
            name: '테스형',
            age: 20,
            email: 'test@example.com'
        },
        {
            id: 2,
            name: '오스형',
            age: 21,
            email: 'os@example.com'
        },
        {
            id: 3,
            name: '겨스형',
            age: 22,
            email: 'gus@example.com'
        }
    ]);

    const [result, setResult] = useState<MyMember[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    const sendData = async () => {
        try {
            setError(null);
            const response = await axios.post<MyMember[]>(
                'http://localhost:9001/myictstudy/api/demo/post/array',
                members,
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );
            setResult(response.data);
        } catch (err) {
            console.error('전송 실패:', err);
            setError('데이터 전송 중 오류가 발생했습니다.');
        }
    };

    return (
        <div>
            <h2>Ex7. JSON 배열 전송</h2>

            <pre>{JSON.stringify(members, null, 2)}</pre>

            <button onClick={sendData}>회원 배열 전송</button>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            <table border={1}>
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>이름</th>
                        <th>나이</th>
                        <th>이메일</th>
                    </tr>
                </thead>
                <tbody>
                    {result && result.length > 0 ? (
                        result.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.age}</td>
                                <td>{item.email}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={4}>전송된 데이터가 없습니다.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Ex7_PostJsonArray;