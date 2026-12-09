import React from 'react'

const Ex4_AnyUnknown: React.FC = () => {
    let data1: any = 100;
    data1="hello";
    data1.toUpperCase();
    data1=true;
    data1=[10, 20 , 30];
    let data2: unknown =100;
    data2 ="hello typescipt";
    if (typeof data2 === "string") {
  console.log(data2.toUpperCase());
}

  return (
    <div>
      <h2>1. Any</h2>
      <p>{JSON.stringify(data1)}</p>

      <h2>2. Unknown</h2>
      <p>{String(data2)}</p>
    </div>
  )
}

export default Ex4_AnyUnknown