import React, { createContext, useContext } from 'react'
const UserContext=createContext<string>("게스트");
const ChildC: React.FC = () => {
    const name = useContext(UserContext);
    return (
        <div style={{ backgroundColor: 'orange', padding: '20px' }}>
            <h2> Child C</h2>
             <h3>안녕하세요. {name} 님!</h3> 
        </div>
    );
}
const ChildB: React.FC = () => {
    return (
        <div style={{ backgroundColor: 'lightgreen', padding: '20px' }}>
            <h2> Child B</h2>
            <ChildC />
        </div>
    );
}

const ChildA: React.FC = () => {
    return (
        <div style={{ backgroundColor: 'pink', padding: '20px' }}>
            <h2> Child A</h2>
            <ChildB />
        </div>
    );
}

const Ex2_ContextBasic: React.FC = () => {
    const name: string = "테스형";
    return (
        <UserContext.Provider value={name}>
        <div style={{ backgroundColor: 'skyblue', padding: '20px' }}>
            <h1>부모 컴포넌트</h1>
            <ChildA />
        </div>
        </UserContext.Provider>
    )

}


    export default Ex2_ContextBasic