import React from 'react'

const Ex2ArrayForMap = () => {
  const fruits = ['사과', '바나나', '포도', '딸기']
  const colors = ['red', 'yellow', '#FC5A8D', 'green']

  const listres = []; // arr.push
  for (let i = 0; i < fruits.length; i++) {
    listres.push(
      <li key={i} style={{ color: colors[i] }}>{fruits[i]}</li>
    )
  }

  return (
    <div>
      <h1>for문 사용 불가능</h1>
      <ul>
        {
          fruits.map((fruit, i) => {
            return <li key={i} style={{ color: colors[i] }}>{fruit}</li>
          })
        }
      </ul>
      <hr />
      <ul>{listres}</ul>
    </div>
  )
}

export default Ex2ArrayForMap