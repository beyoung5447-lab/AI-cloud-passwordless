import React, { useCallback, useState } from 'react';

interface ChildProps {
    count:number;
    onClick: () => void;
}

const Child = React.memo<ChildProps>(({ onClick, count }) => {
    console.log("자식 컴포넌트 렌더링~");
    return (
        <div style={{ backgroundColor: 'orange', padding: '25px' }}>
            <h1>자식 컴포넌트</h1>
            <h2>자식 {count}</h2>
            <button onClick={onClick}>자식버튼 클릭</button>
        </div>
    );
});

const Ex3_ReactMemoFunction: React.FC = () => {
    const [count, setCount] = useState<number>(0);
    const [text, setText] = useState<string>('');
    console.log("부모 컴포넌트 렌더링");

    const handleClick = useCallback(() => {
        setCount(prev => prev + 1);
    }, []);

    return (
        <div>
            <input
                type="text"
                value={text}
                placeholder="문자 입력"
                onChange={e => setText(e.target.value)}
            />
            <p>입력값: {text}</p>
            <p>count: {count}</p>
            <hr />
            <Child onClick={handleClick}count={count} />
        </div>
    );
};

export default Ex3_ReactMemoFunction;