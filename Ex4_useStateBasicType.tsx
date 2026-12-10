import React, { useState } from 'react';

const Ex4_useStateBasicType = () => {
  
  let num: number = 0;

 
  const [count, setCount] = useState<number>(0);

  const onClick1 = (): void => {
    num += 1;
    console.log(`일반 변수 count => ${num}`);
  };

  const onClick2 = (): void => {
    setCount((prev: number) => prev + 1);
  };

  console.log(`컴포넌트 렌더링값(useState) => ${count}`);

  return (
    <div>
      <h1>useState (TypeScript)</h1>
      <button onClick={onClick1}>Click1 (일반 변수)</button>
      <button onClick={onClick2}>Click2 (useState)</button>
      <ul>
        <li>count : {num}</li>
        <li>useState : {count}</li>
      </ul>
    </div>
  );
};

export default Ex4_useStateBasicType;