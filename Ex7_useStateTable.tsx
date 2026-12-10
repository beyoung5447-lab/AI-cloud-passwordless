import React, { useState } from 'react';

interface Person {
  gender: string;
  age: number;
  name: string;
  bloodType: string;
}

const Ex7_useStateTable: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [age, setAge] = useState<number>(0);
  const [gender, setGender] = useState<string>('남성');
  const [bloodType, setBloodType] = useState<string>('A형');

  const [names, setNames] = useState<Person[]>([]);

  const namechange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(`입력값:${e.target.value}`);
    setName(e.target.value);
  };

  const ageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(`입력값:${e.target.value}`);
    setAge(Number(e.target.value));
  };

  const genderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    console.log(`입력값:${e.target.value}`);
    setGender(e.target.value);
  };

  const bloodTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    console.log(`입력값:${e.target.value}`);
    setBloodType(e.target.value);
  };

  const handleAdd = () => {
    if (!name.trim()) return;

    const newPerson: Person = {
      name,
      age,
      gender,
      bloodType,
    };

    setNames([...names, newPerson]);
    setName('');
    setAge(0);
    setGender('남성');
    setBloodType('A형');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>useState 회원 관리 </h1>
      <div
        style={{
          marginBottom: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="이름 입력"
            value={name}
            onChange={namechange}
          />
          <input
            type="number"
            placeholder="20"
            min={1}
            value={age === 0 ? '' : age}
            onChange={ageChange}
          />
          <select value={gender} onChange={genderChange}>
            <option value="남성">남성</option>
            <option value="여성">여성</option>
          </select>
          <select value={bloodType} onChange={bloodTypeChange}>
            <option value="A형">A형</option>
            <option value="B형">B형</option>
            <option value="O형">O형</option>
            <option value="AB형">AB형</option>
          </select>
          <button type="button" onClick={handleAdd}>
            추가
          </button>
        </div>
      </div>

      <table border={1} cellPadding={8} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>이름</th>
            <th>나이</th>
            <th>성별</th>
            <th>혈액형</th>
          </tr>
        </thead>
        <tbody>
          {names.map((person, idx) => (
            <tr key={idx}>
              <td>{person.name}</td>
              <td>{person.age}</td>
              <td>{person.gender}</td>
              <td>{person.bloodType}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Ex7_useStateTable;