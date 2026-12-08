import React from 'react'

const Ex3FilterMap2 = () => {
    const fruits = [
        "사과", "바나나", "딸기",
        "포도", "수박", "청사과"
    ];
   const filtered = fruits.filter(e => {
        return e.length === 2;
    })
    console.log({filtered});


    const res = filtered.map((e,idx)=>{
        return <li key={idx}>{e}</li>
    })
    return (
        <div>
            <h1>filter와 map()</h1>
            <hr />
            <ul>
                {res}
            </ul>
        </div>
    )
}

export default Ex3FilterMap2