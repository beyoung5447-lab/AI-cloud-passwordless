import React, { useState } from 'react';

function Ex6_useStateHook() {
  const [names, setNames] = useState([
    { id: 1, text: '눈사람' },
    { id: 2, text: '얼음' },
    { id: 3, text: '눈' },
    { id: 4, text: '바람' },
  ]);

  const [nextId, setNextId] = useState(5);

  const addName = () => {
    const nextNames = names.concat({
      id: nextId,
      text: `데이터 ${nextId}`,
    });
    setNextId(nextId + 1);
    setNames(nextNames);
  };

  return (
    <div>
      <h1>객체 배열 데이터 추가</h1>
      <button onClick={addName}>Add</button>
      <p>전체 데이터 : {names.length} 개 </p>
      <ul>
        {
          names.map((e, idx) => (
            <li key={idx} style={{
              background: (idx % 2 === 0) ? "pink" : "blue",
              color: 'white'
            }}>{e.text}</li>
          ))
        }
      </ul>
    </div>
  );
}

export default Ex6_useStateHook;