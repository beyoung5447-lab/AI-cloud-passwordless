import React from 'react'

const Ex1_Array: React.FC = () => {
    const mixed = [10, "사과", true];
    const numbers: number[] = [10, 20, 300, 500, 600];
    numbers.push(700);
    const fruits: string[] = ["사과", "바나나", "딸기"];
    fruits.push("포도");
    const scores: Array<number> = [100, 90, 80];
const colors = ["red", "green", "blue"];
const readonlyNumbers: readonly number[] =[100,200,300]
//readonlyNumbers[0]=500;
    return (
        <div>
            <h1>Typescriptarray</h1>
            <h2>혼합 자료형의 배열</h2>
            <p>{mixed.join("/")}</p>
            <h2>2. Number Array</h2>
            <p>{numbers.join(", ")}</p>
            <h2>3. String Array</h2>
            <ul>
                {
                    fruits.map((e, idx) => (<li key={idx}>{e}</li>))
                }
            </ul>
            <p>readonlyNumbers</p>
        </div>
    )
}

export default Ex1_Array