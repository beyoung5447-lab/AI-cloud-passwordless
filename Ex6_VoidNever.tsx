import React from 'react'

const Ex6_VoidNever: React.FC = () => {
    function printMessage(message: string): void {
        console.log(message);
    }

    function add(a: number, b: number): number {
        return a + b;
    }

    function throwError(message: string): never {
        throw new Error(message);
    }

    return (
        <div>
            <h1>void와 never</h1>
            <h2>number의 반환</h2>
            <p>덧셈 결과:{add(10, 20)}</p>
            <h2>void</h2>
            <button onClick={() => {
                printMessage("Void 함수 실행");
                console.log("다음 코드 실행");
            }}>Void 함수 실행 </button>
            <button onClick={() => {
                try {
                    throwError("Never 함수 실행");
                    console.log("이 코드는 실행되지 않음");
                } catch (error) {
                    console.error(error);
                }
            }}>Never 함수 실행</button>
        </div>
    )
} // <- 추가된 닫는 중괄호

export default Ex6_VoidNever