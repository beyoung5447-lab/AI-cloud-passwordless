import React, { useState } from 'react';
import axiosApi from '../api/axios';
import { MyMember } from './MyMember';

const Ex9_Put: React.FC = () => {
  const [member, setMember] = useState<MyMember>({
    id: 1,
    name: '',
    age: 20,
    email: 'tess@ictpass.com',
  });
  const [result, setResult] = useState<MyMember | null>(null);

  const sendData = async () => {
    const response = await axiosApi.put<MyMember>(
      'http://localhost:9001/myictstudy/api/demo/put/1',
      member
    );
    setResult(response.data);
  };

  return (
    <div>
      <h2>Put 전체 수정</h2>
      <p>
        이름 :{' '}
        <input
          type="text"
          name="name"
          value={member.name}
          onChange={(e) => setMember({ ...member, name: e.target.value })}
        />
      </p>
      <p>
        나이 :{' '}
        <input
          type="number"
          name="age"
          value={member.age}
          onChange={(e) => setMember({ ...member, age: Number(e.target.value) })}
        />
      </p>
      <p>
        이메일 :{' '}
        <input
          type="text"
          name="email"
          value={member.email}
          onChange={(e) => setMember({ ...member, email: e.target.value })}
        />
      </p>
      <button onClick={sendData}>전체 수정</button>
      <h3>서버의 응답</h3>
      <pre>{JSON.stringify(result, null, 2)}</pre>
    </div>
  );
};

export default Ex9_Put;