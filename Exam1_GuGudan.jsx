import { tab } from '@testing-library/user-event/dist/tab';
import React from 'react'

const Exam1_GuGuDan = () => {
    const tableRows = [];// tr 반복한 값 저장할 배열
    for (let i = 0; i <= 9; i++) {
        const row = []; // td 반복
        for (let j = 2; j <= 9; j++) {
            if (i === 0) {//타이틀 출력
                row.push(
                    <td key={`${j} x ${i}`}
                        style={{ padding: "8px", border: "1px solid #ccc", backgroundColor: j % 2 === 1 ? "red" : "white", color: j % 2 === 1 ? "white" : "black" }}>
                        {`${j} 단`}
                    </td>
                )
            } else {//구구단 출력
                row.push(
                    <td key={`${j} x ${i}`}
                        style={{ padding: "8px", border: "1px solid #ccc", backgroundColor: j % 2 === 1 ? "red" : "white", color: j % 2 === 1 ? "white" : "black" }}>
                        {`${j} x ${i} = ${j * i}`}
                    </td>
                );
            }
        }
        tableRows.push(<tr key={i}>{row}</tr>)
    }
    return (
        <div>
            <div style={{ padding: "20px", textAlign: "center" }}>
                <h1>Exam1_GuGudan</h1>
                <table style={{ borderCollapse: "collapse", margin: "0 auto" }}>
                    <tbody>{tableRows}</tbody>
                </table>
            </div>
        </div>
    )
}

export default Exam1_GuGuDan