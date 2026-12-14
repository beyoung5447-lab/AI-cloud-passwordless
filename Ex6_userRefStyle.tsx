import React, { useRef } from 'react';

const Exam6_useRefStyle: React.FC = () => {
  const boxRef = useRef<HTMLDivElement>(null);

  const changeColor = (color: string) => {
    if (boxRef.current) {
      boxRef.current.style.backgroundColor = color;
    }
  };

  const changeSize = (size: string) => {
    if (boxRef.current) {
      boxRef.current.style.width = size;
      boxRef.current.style.height = size;
    }
  };

  const changeRadius = (radius: string) => {
    if (boxRef.current) {
      boxRef.current.style.borderRadius = radius;
    }
  };

  const handleReset = () => {
    if (boxRef.current) {
      boxRef.current.style.backgroundColor = 'skyblue';
      boxRef.current.style.width = '150px';
      boxRef.current.style.height = '150px';
      boxRef.current.style.borderRadius = '20%';
    }
  };

  return (
    <div style={{ maxWidth: '700px', margin: '20px auto', padding: '0 16px' }}>
      <h1>useRef DOM 스타일 변경</h1>

      <div
        ref={boxRef}
        style={{
          width: '150px',
          height: '150px',
          backgroundColor: 'skyblue',
          margin: '30px auto',
          transition: '0.3s',
          borderRadius: '20%',
        }}
      ></div>

      <hr />

      <h3>배경색 변경</h3>
      <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
        <button type="button" onClick={() => changeColor('pink')}>
          Pink
        </button>
        <button type="button" onClick={() => changeColor('orange')}>
          Orange
        </button>
        <button type="button" onClick={() => changeColor('green')}>
          Green
        </button>
      </div>

      <h3>크기 변경</h3>
      <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
        <button type="button" onClick={() => changeSize('100px')}>
          100px
        </button>
        <button type="button" onClick={() => changeSize('150px')}>
          150px
        </button>
        <button type="button" onClick={() => changeSize('200px')}>
          200px
        </button>
      </div>

      <h3>모양 변경</h3>
      <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
        <button type="button" onClick={() => changeRadius('0%')}>
          사각형
        </button>
        <button type="button" onClick={() => changeRadius('20%')}>
          둥근 사각형
        </button>
        <button type="button" onClick={() => changeRadius('50%')}>
          원형
        </button>
      </div>

      <hr />

      <div style={{ marginTop: '16px' }}>
        <button type="button" onClick={handleReset}>
          초기화
        </button>
      </div>
    </div>
  );
};

export default Exam6_useRefStyle;