import React, { useEffect, useState } from 'react'

const Ex5_useEffectDependency: React.FC = () => {

  const [count, setCount] = useState<number>(0);
  const [name, setName] = useState<string>("");
  console.log("===== Rendering =====");
  
  
  // useEffect(() => {
  //   console.log("Case1 : 의존성 배열 없는 형태");
  // });
  
  // useEffect(() => {
  //   console.log("Case2 : 초기 Mount");
  // }, []);
// useEffect(() => {
  //   console.log("Case3 : count 의존성");
  // }, [count]);
  // useEffect(() => {
  //   console.log("Case4 : name 의존성");
  // }, [name]);
  // 여러개 일경우
  useEffect(() => {
    console.log("Case5 : count , name");
  }, [count,name]);
  return (
    <div>
      <h1>useEffect 의존성 배열</h1>
      <h3>Count : {count}</h3>
      <button onClick={()=> setCount(count + 1)}>Count 증가</button>
      <hr />
      <input type="text" value={name} placeholder="이름 입력"
        onChange={e => setName(e.target.value)}
      />
      <p>이름 : {name} </p>
    </div>
  )
}

export default Ex5_useEffectDependency