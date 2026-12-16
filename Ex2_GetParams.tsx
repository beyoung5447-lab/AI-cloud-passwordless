import React, { useState } from 'react';

const Ex2_GetParams: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [result, setResult] = useState<string>('');

  const sendData = () => {
    const params = new URLSearchParams({
      name,
      age,
    });
    const queryString = params.toString();
    const message = `쿼리스트링: ?${queryString}\n이름: ${name}, 나이: ${age}`;

    setResult(message);
    alert(message);
  };
  return (
    <div>
      <h2>get query string</h2>
      이름:
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      나이:
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <button type="button" onClick={sendData}>
        전송
      </button>
      <pre>{result}</pre>
    </div>
  );
};

export default Ex2_GetParams;