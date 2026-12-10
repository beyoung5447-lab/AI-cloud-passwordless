import React, { useState } from 'react';

const Ex2_useStateBasic = () => {
  const [count, setCount] = useState(0);

  const onclick1 = function () {
    alert("click test");
    console.log(`일반 변수 count => ${count}`);
    setCount((prev) => prev + 1);
  };

  let sum = 0;
  for (let i = 1; i <= 10; i++) {
    sum += i;
  }

  return (
    <div>
      <h1>event와 일반 변수</h1>
      <button onClick={onclick1}>
        Click1
      </button>
      <ul>
        <li>
          count 값: {count}
        </li>
        <li>
          sum 값: {sum}
        </li>
      </ul>
    </div>
  );
};

export default Ex2_useStateBasic;