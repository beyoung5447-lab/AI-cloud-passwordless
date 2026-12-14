import React, { createContext, useContext, useState } from 'react'

const CountContext = createContext<number>(0);

const ChildC: React.FC = () => {
    const count = useContext(CountContext);
    console.log("Child C Rendering...")
    return (
        <div style={{ backgroundColor: 'orange', padding: '20px' }}>
            <h2> Child C</h2>
            <h3>Count :  {count} </h3>
        </div>
    );
}

const ChildB: React.FC = () => {
    const count = useContext(CountContext);
    console.log("Child B Rendering...")
    return (
        <div style={{ backgroundColor: 'pink', padding: '20px' }}>
            <h2> Child B</h2>
            <h3>Count :  {count} </h3>
        </div>
    );
}

const ChildA: React.FC = () => {
    const count = useContext(CountContext);
    console.log("Child A Rendering...")
    return (
        <div style={{ backgroundColor: 'lightgreen', padding: '20px' }}>
            <h2> Child A</h2>
            <h3>Count :  {count} </h3>
        </div>
    );
}
const Ex3_ContextState: React.FC = () => {
     console.log("부모 Rendering...")
    const [count, setCount] = useState(0);
    return (
        <CountContext.Provider value={count}>

            <button onClick={() => setCount(p => p + 1)}>증가</button>
            <button onClick={() => setCount(p => p - 1)}>감소</button>
            <button onClick={() => setCount(0)}>초기화</button>
            <div>
                <ChildA />
                <ChildB />
                <ChildC />
            </div>
        </CountContext.Provider >
    )
}
export default Ex3_ContextState