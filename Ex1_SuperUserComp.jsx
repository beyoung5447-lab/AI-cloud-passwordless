import React from 'react'
import Ex1_UserComp from './Ex1_UserComp'

const Ex1_SuperUserComp = () => {
  return (
    <div><h1>Props 전달 개념 이해하기</h1>
        <h2>부모 컴포넌트:1) 정상적인 props 전달</h2>
        <Ex1_UserComp name="테스형" age={20}/>
        <hr/>
        <h2>부모 컴포넌트:2) age 누락</h2>
        <Ex1_UserComp name="오스형" age={21}/>
        <h2>부모 컴포넌트:3) name 속성 누락</h2>
        <Ex1_UserComp age={20} />
        <h2>부모 컴포넌트:4) all 속성 누락</h2>
        <Ex1_UserComp />
        <h2>부모 컴포넌트:5) 값을 잘못되게</h2>
        <Ex1_UserComp name="오스형" age="20살"/>
    </div>
  )
}

export default Ex1_SuperUserComp