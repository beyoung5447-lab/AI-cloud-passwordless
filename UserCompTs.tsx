import React from 'react';

interface UserCompProps {
  name: string;
  age: number;
}

const UserCompTs: React.FC<UserCompProps> = ({ name, age }) => {
  return (
    <div>
      <h1>TypeScript 컴포넌트와 Props</h1>
      <p>
        Name : {name} / Age : {age}
      </p>
    </div>
  );
};

export default UserCompTs;