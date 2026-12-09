import React from 'react'

const Ex2_Tuple: React.FC = () => {
   const person: [string, number, boolean] = [
        "테스형", 25, false
    ];
    person[0] ="오스형";
    const[name,age,isAgree]=person;
      return (
    <div>
      <p>이름:{person[0]}</p>
      <p>나이:{person[1]}</p>
      <p>수신여부:{person[2]}</p>
      <p>이름:{name}</p>
      <p>나이:{age}</p>
      <p>수신여부:{isAgree?"예":"아니오"}</p>

    </div>
  )
}

export default Ex2_Tuple