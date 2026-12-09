import React from 'react';

const Ex3_TypeAlias: React.FC = () => {
    // 1) 기본 타입 별칭
    type UserName = string;
    type Price = number;
    const userName: UserName = "테스형";
    const price: Price = 120000;

    // 2) Union Type 별칭
    type UserId = string | number;
    const id1: UserId = "user100";
    const id2: UserId = 200;

    // 3) Literal Type 별칭
    type ButtonColor = "red" | "green" | "blue";
    const buttonColor: ButtonColor = "blue";

    // 4) 배열 타입 별칭
    type ScoreList = number[];
    const scores: ScoreList = [100, 90, 80];

    // 5) Tuple 타입 별칭
    type Position = [number, number];
    const position: Position = [100, 200];
    const [x, y] = position;

    // 6) 객체 타입 별칭
    type Member = {
        name: string;
        age: number;
        address: string;
    };
    const member: Member = {
        name: "테스형",
        age: 25,
        address: "서울",
    };

    // 7) 함수 타입 별칭
    type Calculator = (a: number, b: number) => number;
    const add: Calculator = (a, b) => {
        return a + b + parseInt("28", 10);
    };
    const multiply: Calculator = (a, b) => {
        return a * b;
    };

    return (
        <div>
            <h2>8. 함수 타입 별칭</h2>
            <p>덧셈 : {add(10, 20)}</p>
            <p>곱셈 : {multiply(10, 20)}</p>
            <p>회원 : {member.name} ({member.age}세, {member.address}) / 좌표: ({x}, {y})</p>
            <p>사용자 : {userName} / ID: {id1}, {id2} / 가격: {price.toLocaleString()}원 / 색상: {buttonColor} / 점수: {scores.join(", ")}</p>
        </div>
    );
};

export default Ex3_TypeAlias;