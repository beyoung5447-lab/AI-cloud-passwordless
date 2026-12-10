import React,{useState} from 'react'

const Ex1_HookDemo = () => {
    const [count,setcount] = useState(0);
const onclick=()=>{
    console.log("button click");
    setcount(count+1);
}
  return (
    <div>
        <p>{count}</p>
        <button onClick={onclick}>클릭</button>

    </div>
  )
}

export default Ex1_HookDemo