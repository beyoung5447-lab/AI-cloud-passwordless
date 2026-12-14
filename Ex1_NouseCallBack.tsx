import React, { useState } from 'react'
import ChildButton from './ChildButton';

const Ex1_NouseCallBack: React.FC = () => {
    const [count, setCount] = useState<number>(0);
    const[text, setText] = useState<string>("");
    const myClick =()=>{
        setCount(count +1);
    }
  return (
    <div>
        <h1>Count:{count}</h1>
      <ChildButton onClick={myClick}/>
        <input type="text" value={text} onChange={e => setText(e.target.value)}
        placeholder='아무 글이나 입력'
        />
    </div>
  )
}

export default Ex1_NouseCallBack