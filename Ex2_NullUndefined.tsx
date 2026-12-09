import React from 'react'
// null과 undefined의 차이를 이해하고 React에서 출력되는 결과 확인
const Ex2_NullUndefined: React.FC = () => {
    // 1. undefined 값이 정의되지 않은 상태
    let data1: undefined = undefined;
    // 2. null : 의도적으로 값이 없음을 표현
    let data2: null = null;

    // strictNullChecks
    let name: string | null = "테스형";
    name = null;
    // name = undefined;
    return (
        <div>
            <h2>출력</h2>
            <p>undefined : {String(data1)}</p>
            <p>null : {String(data2)}</p>
            <hr />
            <h2>자료형 출력</h2>
            <p>undefined : {typeof (data1)}</p>
            <p>null : {typeof (data2)}</p>

            <h2>이름 출력</h2>
            <p>이름 : {String(name)}</p>
        </div>
    )
}

export default Ex2_NullUndefined
