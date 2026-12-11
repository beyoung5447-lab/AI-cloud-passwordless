import React, { useState } from 'react'
interface ChildProps {
    count: number;
}

const Child = React.memo<ChildProps>(({ count }) => {
    console.log("자식 컴포넌트가 렌더링 됨");
    return (
        <div style={{ backgroundColor: 'skyblue', padding: '20px' }}>
            <h3>전달 받은 count:{count}</h3>
        </div>
    );
});

const Ex2_ReactMemoBasic: React.FC = () => {
    const [count, setCount] = useState<number>(0);
    const [text, setText] = useState<string>('');
    console.log("부모 컴포넌트가 렌더링 됨");
    return (
        <div>
            <h1>React.memo 적용 후</h1>
            <input
                type="text"
                value={text}
                placeholder="문자 입력"
                onChange={e => setText(e.target.value)}
            />
            <p>입력값 : {text}</p>
            <button onClick={() => setCount(prev => prev + 1)}>Count 증가</button>
            <p>부모 Count : {count}</p>
            <hr />
            <Child count={count} />
        </div>
    );
};
export default Ex2_ReactMemoBasic