import React, { useState, useMemo } from "react";

const Exam3_GuGuDan = () => {
    const [dan, setDan] = useState(5);
    const [limit, setLimit] = useState(2);
    const [color, setColor] = useState("green");

    const dans = useMemo(() => Array.from({ length: 9 }, (_, i) => i + 1), []);
    const multiplyRows = useMemo(() => Array.from({ length: 9 }, (_, i) => i + 1), []);

    // dan과 범위(limit)가 바뀔 때만 양쪽 단 범위(start ~ end) 계산
    const { start, end } = useMemo(() => {
        console.log("========== useMemo 실행 ==========");
        console.log(`Dan : ${dan}, 범위 : ${limit}`);

        const calcStart = Math.max(1, dan - limit);
        const calcEnd = Math.min(9, dan + limit);

        console.log(`start,end => ${calcStart} | ${calcEnd}`);
        return { start: calcStart, end: calcEnd };
    }, [dan, limit]);

    return (
        <div style={{ padding: "24px", textAlign: "center", fontFamily: "sans-serif" }}>
            <h1 style={{ marginBottom: "18px" }}>useMemo 구구단</h1>

            {/* 컨트롤 영역 */}
            <div
                style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "22px",
                    fontSize: "14px",
                }}
            >
                <label>
                    Dan :{" "}
                    <input
                        type="number"
                        min={1}
                        max={9}
                        value={dan}
                        onChange={(e) => {
                            const val = Number(e.target.value);
                            if (val >= 1 && val <= 9) setDan(val);
                            else if (e.target.value === "") setDan(1);
                        }}
                        style={{ width: "46px", padding: "3px 6px" }}
                    />
                </label>

                <label>
                    범위 :{" "}
                    <select
                        value={limit}
                        onChange={(e) => setLimit(Number(e.target.value))}
                        style={{ padding: "3px 6px" }}
                    >
                        <option value={0}>0</option>
                        <option value={1}>1</option>
                        <option value={2}>2</option>
                        <option value={3}>3</option>
                        <option value={4}>4</option>
                    </select>
                </label>

                <label style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    색상 :
                    <input
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        style={{
                            width: "44px",
                            height: "24px",
                            padding: 0,
                            border: "1px solid gray",
                            cursor: "pointer",
                        }}
                    />
                </label>
            </div>

            {/* 구구단 테이블 */}
            <table
                style={{
                    borderCollapse: "collapse",
                    margin: "0 auto",
                    border: "1px solid white",
                    minWidth: "760px",
                    fontSize: "13px",
                }}
            >
                <thead>
                    <tr>
                        {dans.map((d) => {
                            const isInRange = d >= start && d <= end;
                            return (
                                <th
                                    key={d}
                                    style={{
                                        padding: "9px 14px",
                                        border: "1px solid white",
                                        backgroundColor: isInRange ? color : "white",
                                        color: isInRange ? "white" : "black",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {d}단
                                </th>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {multiplyRows.map((num) => (
                        <tr key={num}>
                            {dans.map((d) => {
                                const isInRange = d >= start && d <= end;
                                return (
                                    <td
                                        key={`${d}-${num}`}
                                        style={{
                                            padding: "8px 14px",
                                            border: "1px solid white",
                                            backgroundColor: isInRange ? color : "white",
                                            color: isInRange ? "white" : "black",
                                        }}
                                    >
                                        {`${d} x ${num} = ${d * num}`}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Exam3_GuGuDan;