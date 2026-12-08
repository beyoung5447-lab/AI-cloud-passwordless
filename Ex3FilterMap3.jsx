import React from 'react'

const Ex3_FilterMap3 = () => {
  const fruits = [
    "사과", "바나나", "딸기",
    "포도", "수박", "청사과"
  ];
  const keyword ="사";
  return (
    <div>
      <h1>메서드 체이닝을 하면서 JSX에 적용</h1>
      <hr />
      <ul>
        {/*
          fruits.filter(e => e.length === 2)
            .map((e,index) => (
              <li key={index}>{e}</li>
            ))
        */}
         
         { fruits.filter(e => e.includes(keyword))
            .map((e,index) => (
              <li key={index}>{e}</li>
            ))
        }
      </ul>
    </div>
  )
}

export default Ex3_FilterMap3