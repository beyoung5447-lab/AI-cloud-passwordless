import React from 'react'

const Ex1_Union: React.FC = () => {

    let userId: string | number = "user100";
    console.log(`초기화 시킨 값 :${userId}`);
    userId = 100;
    console.log(`number 값 :${userId}`);

    let data: string | number | boolean = "Hello";
    data = 200;
    data = true;
    const mixedArray: (string | number)[] = [
        "apple", "banana", 100, 200
    ]
    mixedArray.push("딸기");
    mixedArray.push(300);
    let arr: string[] | number[] = [10, 20, 30];
    arr = ["사과", "바나나", "딸기"];
    function formatData(value: string | number): string {
        console.log(typeof (value));
       // return value.toLocaleString();
       if (typeof value =="string") {
        return value.toUpperCase();
        
       } else {
        return value.toLocaleString();
       }
    }
    return (
        <div>
            <h1>TypeScript Union Type</h1>

            <h2>1. 기본 Union Type</h2>

            <p>사용자 ID : {userId}</p>

            <p>자료형 : {typeof userId}</p>


            <h2>2. 여러 자료형 허용</h2>

            <p>데이터 : {String(data)}</p>

            <p>자료형 : {typeof data}</p>


            <h2>3. Union Type 배열</h2>
            <p>String: {formatData("안녕하세요 타입스크래트에요!!")}</p>
            <p>Number:{formatData(120000)}</p>
        </div>
    )
}

export default Ex1_Union
