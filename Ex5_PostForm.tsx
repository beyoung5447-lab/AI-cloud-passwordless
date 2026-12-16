import React, { useState } from 'react';
import axiosApi from '../api/axios';
import { MyMember } from './MyMember';

const Ex5_PostForm: React.FC = () => {
  const [member, setMember] = useState<MyMember>({
    id: 1,
    name: '',
    age: 20,
    email: '',
  });
  const [result, setResult] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setMember((prev) => ({
      ...prev,
      [name]: name === 'age' || name === 'id' ? Number(value) : value,
    }));
  };

  const sendData = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    try {
      const params = new URLSearchParams();
      params.append('id', String(member.id));
      params.append('name', member.name);
      params.append('age', String(member.age));
      params.append('email', member.email);

      const response = await axiosApi.post('/api/demo/post/form', params);
      setResult(JSON.stringify(response.data, null, 2));
    } catch (error) {
      setResult(error instanceof Error ? error.message : String(error));
    }
  };

  return (
    <div>
      <h2>Ex5. ModelAttribute 전송</h2>
      <form onSubmit={sendData}>
        <p>
          번호 : <input type="number" name="id" value={member.id} onChange={handleChange} />
        </p>
        <p>
          이름 : <input type="text" name="name" value={member.name} onChange={handleChange} />
        </p>
        <p>
          나이 : <input type="number" name="age" value={member.age} onChange={handleChange} />
        </p>
        <p>
          이메일: <input type="email" name="email" value={member.email} onChange={handleChange} />
        </p>
        <button type="submit">전송</button>
      </form>
      {result && <pre>{result}</pre>}
    </div>
  );
};

export default Ex5_PostForm;