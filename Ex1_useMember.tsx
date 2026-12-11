import React, { useMemo, useState } from 'react';

const memoTotal = (n: number): number => {
  console.log("memoTotal()계산 실행");
  let total = 0;
  for (let i = 0; i < 100000000; i++) {
    total += i;
  }
  return total + n;
};

const Ex1_useMember: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [text, settext] = useState('');
  console.log("컴포넌트 Rendering....");
  const result = memoTotal(count);
  const memoResut = useMemo(() => {
    console.log("useMemo 계산 실행");
    return memoTotal(count);

  }, [count]);
  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={e => {
          settext(e.target.value);
          console.log(`입력값: ${e.target.value}`);
        }}
      />
      <p>입력값: {text}</p>
      <button onClick={() => setCount(prev => prev + 1)}>Count 증가</button>
      <hr />
      <p style={{ backgroundColor: "white" }}>
        {/*일반 함수 결과 : {result}*/}
        <strong>
          useMemo 결과:{memoResut}
        </strong>
      </p>
    </div>
  );
};

export default Ex1_useMember;