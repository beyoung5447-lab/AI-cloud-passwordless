import React, { useRef, useState } from "react";

interface Person {
  name: string;
  age: number;
}

const Ex5_useRefinput: React.FC = () => {
  const nameRef = useRef<HTMLInputElement>(null);
  const ageRef = useRef<HTMLInputElement>(null);
  const [people, setPeople] = useState<Person[]>([]);

  const addPerson = () => {
    const name = nameRef.current?.value.trim() ?? "";
    const ageRaw = ageRef.current?.value.trim() ?? "";
    const age = Number(ageRaw);

    if (!name) {
      alert("이름을 입력하세요.");
      nameRef.current?.focus();
      return;
    }

    if (!ageRaw || Number.isNaN(age) || age < 1) {
      alert("나이를 1 이상의 숫자로 입력하세요.");
      ageRef.current?.focus();
      return;
    }

    setPeople((prev) => [...prev, { name, age }]);

    if (nameRef.current) nameRef.current.value = "";
    if (ageRef.current) ageRef.current.value = "";
    nameRef.current?.focus();
  };

  return (
    <div>
      <h1>useRef를 활용한 회원 등록</h1>
      이름 : <input type="text" ref={nameRef} />
      나이 : <input type="number" ref={ageRef} min={1} />
      <button onClick={addPerson}>회원추가</button>
      <hr />
      <h3>등록 인원 : {people.length}명</h3>
      <table style={{ width: "400px", textAlign: "center", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ border: "1px solid black", backgroundColor: "pink" }}>
            <th>번호</th>
            <th>이름</th>
            <th>나이</th>
          </tr>
        </thead>
        <tbody>
          {people.map((p, i) => (
            <tr key={`${p.name}-${p.age}-${i}`}>
              <td>{i + 1}</td>
              <td>{p.name}</td>
              <td>{p.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Ex5_useRefinput;