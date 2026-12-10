import React, { useState, useEffect } from 'react';
import Ex1_Child from './Ex1_Child';
const Ex4_useEffect: React.FC = () => {
    const [count,setCount] = useState(0);
    useEffect(() => {
    document.title = `Count: ${count}`;
    console.log('변경된 count:', count);
  }, [count]);
  return (
   <div>
      <h1>간단하게 useState구조 문법 테스트 </h1>
      <button onClick={ e => setCount(count + 1)}>증가 시키기</button>
      <p>count:{count}</p>
      <Ex1_Child count={count}/>
    </div>
  )
}

export default Ex4_useEffect