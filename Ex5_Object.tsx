import React from 'react'

const Ex5_Object: React.FC = () => {
    const user1:object = {
        name:"테스형",
        age:25

    };
    console.log(user1);
   const user2:{
    name: String;
    age: number;
   } = {name:"오스형",age:30};
   const user3={
    name:"거스형",
    age:35
   };
   console.log(user2.name);
   console.log(user2.age);
   user2.age=20;
   console.log(user2.age);
  return (
    <div>
      <h1>객체 자료형</h1>
      <h2>1.object</h2>
      <p>{JSON.stringify(user1)}</p>
      <h2>객체리터링 직접 자료형으로 지정</h2>
      <p>{user2.name} / {user2.age}</p>
  <h2>3. 객체 타입 추론</h2>
  <p>{user3.name} / {user3.age}</p>

    </div>
  )
}

export default Ex5_Object