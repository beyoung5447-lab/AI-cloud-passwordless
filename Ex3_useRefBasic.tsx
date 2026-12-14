import React, { useRef, useState } from 'react';

const Ex3_useRefBasic: React.FC = () => {
    let count = 0;
    const [stateCount, setStateCount] = useState<number>(0);
    const first = useRef<number>(0);
    const refCount = useRef<number>(0);

    console.log('컴포넌트 렌더링');

    const increment1 = () => {
        count++;
        console.log(`일반변수: ${count}`);
    };

    const increment2 = () => {
        setStateCount((prev) => prev + 1);
    };

    const increment3 = () => {
        refCount.current++;
        console.log(`refCount: ${refCount.current}`);
    };

    const checkValue = () => {
        console.log('======================');
        console.log(`일반변수: ${count}`);
        console.log(`state 변수: ${stateCount}`);
        console.log(`Ref 변수: ${refCount.current}`);
    };

    return (
        <div>
            
            <div style={{ backgroundColor: 'pink', padding: '20px' }}>
                <h2>일반 변수</h2>
                <button onClick={increment1}>일반변수</button>
            </div>
            <hr />
            <div style={{ backgroundColor: 'skyblue', padding: '20px' }}>
                <h2>State : {stateCount}</h2>
                <button onClick={increment2}>State</button>
            </div>
            <hr />
            <div style={{ backgroundColor: 'lightblue', padding: '20px' }}>
                <h2>Ref 변수</h2>
                <button onClick={increment3}>Ref</button>
            </div>
            <hr />
            <button onClick={checkValue}>현재 변수값 확인</button>
        </div>
    );
};

export default Ex3_useRefBasic;