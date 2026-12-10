import React, { useState } from 'react';

interface NameItem {
  id: number;
  text: string;
}

const Ex5_useStateHook: React.FC = () => {
  const [names, setNames] = useState<NameItem[]>([
    { id: 1, text: '눈사람' },
    { id: 2, text: '얼음' },
    { id: 3, text: '눈' },
    { id: 4, text: '바람' },
    { id: 5, text: '구름' },
    { id: 6, text: '햇살' }
  ]);

  return (
    <div>
      <ul>
        {names.map((item) => (
          <li key={item.id}>{item.text}</li>
        ))}
      </ul>
    </div>
  );
};

export default Ex5_useStateHook;