import React from 'react'

const Ex3_DataTypeBasic: React.FC = () => {
  const fn1 = () => { console.log("Hello") }
  const fn2 = () => { console.log("Hello") }
  return (
    <div>
      <ul>
        <li>{String(Object.is(10, 10))}</li>
        <li>{String(Object.is("테스형", '테스형'))}</li>
        <li>{String(Object.is({ age: 20 }, { age: 20 }))}</li>
        <li>{String(Object.is([1, 2, 3], [1, 2, 3]))}</li>
        <li>{String(Object.is(fn1, fn2))}</li>
      </ul>
    </div>
  )
}
export default Ex3_DataTypeBasic