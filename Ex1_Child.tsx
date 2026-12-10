import React from 'react'

interface Props {
  count:number;
}

const Ex1_Child: React.FC<Props> = (prop) => {
    console.log("자식 props",prop);
    const{count}=prop;
    const bgcolor = count % 2==1?'skyblue':'red';
    console.log("자식 컴포넌트 렌더링", count);
  return (
    <div>
      <h3 style={{ backgroundColor: bgcolor }}>
        자식 컴포넌트에서 받은 count: {count}
      </h3>
    </div>
  )
}

export default Ex1_Child