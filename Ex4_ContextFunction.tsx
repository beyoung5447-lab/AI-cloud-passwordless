import React, { createContext, useState, useContext } from 'react'

interface CountContextType {
    count: number;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
}

const CountContext = createContext<CountContextType | null>(null);


const CountView: React.FC = () => {
    const context = useContext(CountContext);
    if (context == null) {
        return null;
    }
    const { count } = context;
    return (<div style={{ backgroundColor: 'orange', padding: '20px' }}>
        <h2>Count View</h2>
        <p style={{ fontSize: '20px' }}>{count}</p>
    </div>);
}

const CountButton: React.FC = () => {
    const context = useContext(CountContext);
    if (context == null) {
        return null;
    }
    const { increment, decrement, reset } = context;
    return (<div style={{ backgroundColor: 'lightgreen', padding: '20px' }}>
        <button onClick={increment}>증가</button>
        <button onClick={decrement}>감소</button>
        <button onClick={reset}>초기화</button>
    </div>);
}


const Ex4_ContextFunction: React.FC = () => {
    const [count, setCount] = useState<number>(0);
    const increment = () => {
        setCount(prev => prev + 1);
    };
    const decrement = () => {
        setCount(prev => prev - 1);
    };

    const reset = () => {
        setCount(0);
    }
    return (
        <CountContext.Provider value={{
            count, increment, decrement, reset
        }}>
            <div>
                <h1>함수 공유 방법</h1>
                <CountView />
                <CountButton />
            </div>
        </CountContext.Provider>
    )
}

export default Ex4_ContextFunction