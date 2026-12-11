import React, { useMemo, useState } from 'react';
interface StudentSummaryProps {
  name: string;
  total: number;
  average: number;
}


const StudentSummary: React.FC<StudentSummaryProps> = React.memo(
  ({ name, total, average }) => {
    console.log(' StudentSummary (자식 컴포넌트) 렌더링됨');

    return (
      <div
        
      >
        <h3>학생 성적 요약</h3>
        <p>이름: {name}</p>
        <p>총점: {total}점</p>
        <p>평균: {average.toFixed(1)}점</p>
      </div>
    );
  }
);

const Exam4_ReactMemo: React.FC = () => {

  const [name] = useState<string>('테스형');
  const [korean, setKorean] = useState<number>(80);
  const [english, setEnglish] = useState<number>(90);
  const [bgColor, setBgColor] = useState<string>('white');

  
  const { total, average } = useMemo(() => {
    console.log(' useMemo: 총점과 평균 계산 실행됨');
    const sum = korean + english;
    const avg = sum / 2;
    return { total: sum, average: avg };
  }, [korean, english]);


  const handleToggleBgColor = () => {
    setBgColor((prev) => (prev === 'white' ? 'skyblue' : 'white'));
  };

  return (
    <div
      style={{
        padding: '24px',
        backgroundColor: bgColor,
        minHeight: '300px',
        transition: 'background-color 0.2s ease',
      }}
    >
      <h2>학생 성적 관리 (React.memo & useMemo 실습)</h2>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button type="button" onClick={() => setKorean((prev) => prev + 5)}>
          국어 +5 (현재: {korean})
        </button>
        <button type="button" onClick={() => setEnglish((prev) => prev + 5)}>
          영어 +5 (현재: {english})
        </button>
        <button type="button" onClick={handleToggleBgColor}>
          배경색 변경
        </button>
      </div>


      <StudentSummary name={name} total={total} average={average} />
    </div>
  );
};

export default Exam4_ReactMemo;