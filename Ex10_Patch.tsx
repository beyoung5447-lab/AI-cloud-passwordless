import React, { useState } from 'react';
import axiosApi from '../api/axios';

const Ex10_Patch: React.FC = () => {
  const [name, setName] = useState<string>('오스형');
  const [result, setResult] = useState<string>('');

  const updateName = async () => {
    try {
      const response = await axiosApi.patch('/api/demo/patch/1', { name });
      setResult(JSON.stringify(response.data, null, 2));
    } catch (error) {
      setResult(JSON.stringify(error, null, 2));
    }
  };

  return (
    <div>
      <h2>Ex10. PATCH 일부 수정</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={updateName}>이름만 수정</button>
      <pre>{result}</pre>
    </div>
  );
};

export default Ex10_Patch;