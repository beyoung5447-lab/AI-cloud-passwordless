import React from 'react'

export const Ex3FilterMap1 = () => {
    const fruits = [
        "사과", "바나나", "딸기",
        "포도", "수박", "청사과"
    ];
    const res = fruits.filter((e)=>{
        return e !=="바나나";

    })
  return (
    <div>
        <h1>Filter 복습</h1>
        <hr/>
        <h2>원본 배열</h2>
            {fruits.join(",")}
            <h3>바나나를 제외한 배열</h3>
            {res.join(",")}
    </div>
  )
}
