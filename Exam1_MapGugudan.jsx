import React from 'react'

const Exam1_MapGugudan = () => {
    
    const rows = Array.from({ length: 10 }, (_, i) => i);
   
    const dans = Array.from({ length: 8 }, (_, i) => i + 2);
    return (
        
        <div style={{ padding: "20px", textAlign: "center" }}>
            <h1>Exam1_GuGudan</h1>

            <table style={{
                borderCollapse: "collapse",
                margin: "0 auto"
            }}>
                <tbody>
                {rows.map((row) => (
                    <tr key={row}>
                        {dans.map((dan) => (
                            <td key={dan} style={{ border: "1px solid black", padding: "8px" }}>
                                {row === 0 ? `${dan}단` : `${dan} * ${row} = ${dan * row}`}
                            </td>
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
}

export default Exam1_MapGugudan