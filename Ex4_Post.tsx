import React, { useState } from 'react';
import axiosApi from '../api/axios';

const Ex4_Post: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [age, setAge] = useState<number>(0);
  const [result, setResult] = useState<string>('');

  const postQuery = async () => {
    const response = await axiosApi.post('/api/demo/post/param', null, {
      params: { name, age }
    });
    console.log(JSON.stringify(response.data, null, 2));
    setResult(JSON.stringify(response.data, null, 2));
  };

  const postBody = async () => {
    const params = new URLSearchParams();
    params.append('name', name);
    params.append('age', String(age));
    const response = await axiosApi.post('/api/demo/post/param', params, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    setResult(JSON.stringify(response.data, null, 2));
  };

  return (
    <div>
      <h2>Ex4. POST RequestParam</h2>
      이름 : <input value={name} onChange={e => setName(e.target.value)} />
      나이 : <input type="number" value={age} onChange={e => setAge(Number(e.target.value))} />
      <button onClick={postQuery}>Query 전송</button>
      <button onClick={postBody}>Body 전송</button>
      <div>{result}</div>
    </div>
  );
};

export default Ex4_Post;