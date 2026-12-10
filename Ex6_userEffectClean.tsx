import React, { useEffect, useState } from 'react';


const Child = () => {
  console.log("자식 렌더링!");
  useEffect(() => {
    console.log("자식 useEffect Setup");
    
    return () => {
      console.log("자식 useEffect Cleanup");
    };
  }, []);

  return (
    <h2 style={{ backgroundColor: "skyblue" }}>
      자식 컴포넌트
    </h2>
  );
};

const Ex6_useEffectCleanup: React.FC = () => {
  const [show, setShow] = useState<boolean>(false);

  return (
    <div>
      <button onClick={() => setShow(true)}>컴포넌트 생성</button>
      <button onClick={() => setShow(false)}>컴포넌트 제거</button>
      {show && <Child />}
    </div>
  );
};

export default Ex6_useEffectCleanup;