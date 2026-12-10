import React, { useState, useEffect } from 'react';

const Ex3_BatchUpdateExample: React.FC = () => {
  const [state1, setState1] = useState(0);
  const [state2, setState2] = useState(0);


  useEffect(() => {
    console.log('state1 updated to:', state1);
  }, [state1]);

  useEffect(() => {
    console.log('state2 updated to:', state2);
  }, [state2]);

  const stateClick = () => {
    console.log('이벤트 시작');
    console.log('Before setState1:', state1);
    setState1((prev) => prev + 1);
    console.log('after setState1 (아직 이전 렌더링의 값):', state1);

    console.log('Before setState2:', state2);
    setState2((prev) => prev + 1);
    console.log('after setState2 (아직 이전 렌더링의 값):', state2);
    console.log('이벤트 종료');
  };

  console.log('rendering:', state1, state2);

  return (
    <div>
      <p>state1: {state1}</p>
      <p>state2: {state2}</p>
      <button onClick={stateClick}>버튼</button>
    </div>
  );
};

export default Ex3_BatchUpdateExample;