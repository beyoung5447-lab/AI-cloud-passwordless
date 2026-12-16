import React, { useState } from 'react';
import axios from 'axios';
import { MyMember } from './MyMember';

const axiosApi = axios.create({
  baseURL: 'http://localhost:9001/myictstudy/api/demo/get/member',
  timeout: 10000,
});

const Ex3_GetPath: React.FC = () => {
  const [id, setId] = useState<string>('');
  const [member, setMember] = useState<MyMember | null>(null);

  const getMember = async () => {
    const trimmedId = id.trim();
    if (!trimmedId) {
      alert('회원번호를 입력하세요.');
      return;
    }

    try {
      
      const response = await axiosApi.get<MyMember>(`/${trimmedId}`);
      setMember(response.data);
    } catch (error) {
      console.error('회원 조회 실패:', error);
      setMember(null);
    }
  };

  return (
    <div>
      <h2>Ex3. Path Variable</h2>
      회원번호 :{' '}
      <input
        type="number"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <button onClick={getMember}>조회</button>

      {member && (
        <div>
          <p>메시지 : {member.id}</p>
          <p>이름 : {member.name}</p>
          <p>나이 : {member.age}</p>
          <p>이메일 : {member.email}</p>
        </div>
      )}
    </div>
  );
};

export default Ex3_GetPath;