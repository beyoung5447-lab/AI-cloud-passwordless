import React from 'react'
//문자열, 숫자, 논리 자료형
// number 숫자(정수 및 실수) , string 문자열 , boolean
// 자바스크립트 : let 변수명 = 10;
// 타입스크립트 : let 변수명: 자료형 = 값;
const Ex1_Primitive: React.FC = () => {
    //실습 포인트) Ex1_Test.jsx랑 비교
    //let name = "테스형";
    //name = 100; //- tsx 는 타입스크립트 이기 때문에 이게 가능하다.
    let name: string = "테스형";
    //name = 100; // 당연히 string을 넣어야 한다.

    let age: number = 25;
    let height: number = 175.5;
    let price: number = 100000;
    let isLogin: boolean = true;
      let isAdmin: boolean = false;
    return (
        <div>
<h1>Typescript의 자료형</h1>
<h2>1.string</h2>
<p>이름:{name}</p>
<p>나이:{age}</p>
<p>키:{height}cm</p>
<p>가격:{price.toLocaleString()}</p>
<p>일반 로그인:(String(isLogin))</p>
<p>
    {isLogin?"로그인 완료":"로그인 필요"}
</p>
        </div>
    
    )
}

export default Ex1_Primitive
