import React from 'react'

const Ex4_Interface: React.FC = () => {
    interface car{
        brand: string;
        model: string;
        price: number;
    }
    const mycar: car={
        brand: "rolls royce",
        model: "phantom",
        price: 1000000000
    }
   mycar.price=5500;
  return (
    <div>
      <h1>TypeScript Interface</h1>

            <h2>1. 첫 번째 자동차</h2>

            <p>제조사 : {mycar.brand}</p>

            <p>모델명 : {mycar.model}</p>

            <p>가격 : {mycar.price.toLocaleString()}만원</p>


            <hr />


           
    </div>
  )
}

export default Ex4_Interface