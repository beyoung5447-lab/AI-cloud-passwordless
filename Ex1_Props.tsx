import React from 'react'

interface UserProps {
    name: string;
}

const ChildC: React.FC<UserProps> = ({ name }) => {
    return (
        <div style={{ backgroundColor: 'orange', padding: '20px' }}>
            <h2> Child C</h2>
            <h3>안녕하세요. {name} 님!</h3>
        </div>
    );
}
const ChildB: React.FC<UserProps> = ({ name }) => {
    return (
        <div style={{ backgroundColor: 'lightgreen', padding: '20px' }}>
            <h2> Child B</h2>
            <ChildC name={name} />
        </div>
    );
}

const ChildA: React.FC<UserProps> = ({ name }) => {
    return (
        <div style={{ backgroundColor: 'pink', padding: '20px' }}>
            <h2> Child A</h2>
            <ChildB name={name} />
        </div>
    );
}

const Ex1_Props: React.FC = () => {
    const name: string = "테스형";
    return (
        <div style={{ backgroundColor: 'skyblue', padding: '20px' }}>
            <h1>부모 컴포넌트</h1>
            <ChildA name={name} />
        </div>
    )
}

export default Ex1_Props