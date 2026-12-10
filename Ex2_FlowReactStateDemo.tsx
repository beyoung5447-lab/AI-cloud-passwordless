import React, { useState } from 'react';

interface ChildProps {
  state: number;
}

const Child = ({ state }: ChildProps) => {
  console.log('자식 렌더링', state);
  return <button>{state}</button>;
};

const Ex2_FlowReactStateDemo: React.FC = () => {
  const [number1, setNumber1] = useState<number>(0);
  const [number2, setNumber2] = useState<number>(0);

  console.log('부모 렌더링', number1, number2);

  const incrementBtn = () => {
    console.log('===이벤트 시작 ===');
    setNumber1((prev) => prev + 2);
    setNumber2((prev) => prev + 3);
    console.log('===이벤트 종료====');
  };

  return (
    <div>
      <h2>하위 컴포넌트와 useState</h2>
      <Child state={number1} />
      <Child state={number2} />
      <button onClick={incrementBtn}>Change</button>
    </div>
  );
};

export default Ex2_FlowReactStateDemo;