import React, { useState } from 'react'
const Ex8_useStateUpdate: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  const add1 = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };
  const add2 = () => {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  };
  return (
    <div>
        <p>{count}</p>
<button onClick={add1}>일반</button>
<button onClick={add2}>함수</button>
<button onClick={()=> setCount(0)}>초기화</button>
    </div>
  )
}
export default Ex8_useStateUpdate
