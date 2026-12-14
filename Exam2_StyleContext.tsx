import React, { createContext, useContext, useState } from "react";

// 1. interface를 사용하여 Context의 자료형 선언
interface StyleContextType {
  bgColor: string;
  fontSize: number;
}

// 초기값 설정 (배경색: #87ceeb, 글자 크기: 20px)
const initialStyle: StyleContextType = {
  bgColor: "#87ceeb",
  fontSize: 20,
};

// Context 생성
const StyleContext = createContext<StyleContextType>(initialStyle);

// ChildA 컴포넌트: useContext로 스타일을 받아 적용
const ChildA: React.FC = () => {
  const { bgColor, fontSize } = useContext(StyleContext);

  return (
    <div
      style={{
        backgroundColor: bgColor,
        fontSize: `${fontSize}px`,
        padding: "20px 28px",
        marginBottom: "16px",
      }}
    >
      Child A : 안녕하세요!
    </div>
  );
};

// ChildB 컴포넌트: useContext로 스타일을 받아 적용
const ChildB: React.FC = () => {
  const { bgColor, fontSize } = useContext(StyleContext);

  return (
    <div
      style={{
        backgroundColor: bgColor,
        fontSize: `${fontSize}px`,
        padding: "20px 28px",
      }}
    >
      Child B : 안녕하세요!
    </div>
  );
};

// 부모 컴포넌트: 상태 관리 및 Provider로 스타일 객체 전달
export default function App() {
  const [bgColor, setBgColor] = useState<string>("#87ceeb");
  const [fontSize, setFontSize] = useState<number>(20);

  // 배경색과 글자 크기를 하나의 객체로 구성
  const styleValue: StyleContextType = {
    bgColor,
    fontSize,
  };

  const handleDecreaseFont = () => {
    setFontSize((prev) => Math.max(10, prev - 2));
  };

  const handleIncreaseFont = () => {
    setFontSize((prev) => prev + 2);
  };

  return (
    <StyleContext.Provider value={styleValue}>
      <div style={{ padding: "24px", fontFamily: "sans-serif" }}>
        <h1 style={{ marginTop: 0, fontSize: "36px" }}>공통 스타일 변경</h1>

        {/* 배경색 선택기 및 글자 크기 조절 버튼 */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <input
            type="color"
            aria-label="배경색 선택"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            style={{ width: "64px", height: "36px", cursor: "pointer" }}
          />
          <button
            type="button"
            onClick={handleDecreaseFont}
            style={{ padding: "8px 12px", fontSize: "16px", cursor: "pointer" }}
          >
            글자 작게
          </button>
          <button
            type="button"
            onClick={handleIncreaseFont}
            style={{ padding: "8px 12px", fontSize: "16px", cursor: "pointer" }}
          >
            글자 크게
          </button>
        </div>

        <p style={{ fontSize: "20px", margin: "16px 0" }}>
          글자 크기 : {fontSize}px
        </p>

        <hr style={{ border: "none", borderTop: "1px solid #ccc", marginBottom: "20px" }} />

        {/* 자식 컴포넌트들 */}
        <ChildA />
        <ChildB />
      </div>
    </StyleContext.Provider>
  );
}