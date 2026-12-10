import React, { useEffect, useState } from 'react';

const Timer = () => {
  const [seconds, setSeconds] = useState<number>(0);

  useEffect(() => {
    console.log('타이머 시작');
    const timerId = setInterval(() => {
      setSeconds((prev) => prev + 1);
      console.log('타이머 실행');
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return (
    <div>
      <h2>경과 시간 : {seconds}초</h2>
    </div>
  );
};

const Ex7_useEffectTimer: React.FC = () => {
  const [show, setShow] = useState<boolean>(false);

  return (
    <div>
      <button onClick={() => setShow(true)}>컴포넌트 생성</button>
      <button onClick={() => setShow(false)}>컴포넌트 제거</button>
      {show && <Timer />}
    </div>
  );
};

export default Ex7_useEffectTimer;