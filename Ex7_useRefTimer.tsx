import React, { useEffect, useRef, useState } from 'react';

const Ex7_useRefTimer: React.FC = () => {
  const [seconds, setSeconds] = useState<number>(0);
  const [running, setRunning] = useState<boolean>(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  console.log('컴포넌트 렌더링');

  const start = () => {
    if (timerRef.current !== null) {
      return;
    }

    timerRef.current = setInterval(() => {
      console.log('타이머 살아있음!');
      setSeconds((prev) => prev + 1);
    }, 1000);

    setRunning(true);
    console.log(`타이머 시작: ${timerRef.current}`);
  };

  const stop = () => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRunning(false);
    console.log('타이머 정지');
  };

  const reset = () => {
    stop();
    setSeconds(0);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>useRef 타이머 관리</h1>
      <h2 style={{ fontSize: '50px', backgroundColor: 'skyblue' }}>{seconds}초</h2>
      <p>상태: {running ? '실행중' : '정지'}</p>
      <button onClick={start} disabled={running}>
        시작
      </button>
      <button onClick={stop} disabled={!running}>
        정지
      </button>
      <button onClick={reset}>리셋</button>
    </div>
  );
};

export default Ex7_useRefTimer;