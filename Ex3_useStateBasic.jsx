import React, { useState } from 'react';

const Ex3_useStateBasic = () => {
  const [count, setCount] = useState(0);

  const onclick1 = function () {
    setCount(count + 1);
  };

  console.log(`컴포넌트 렌더링값 => ${count}`);

  return (
    <div>
      <h1>useState</h1>
      <p>usestate:{count}</p>
      <button onClick={onclick1}>
        click(useState)
      </button>
    </div>
  );
};

export default Ex3_useStateBasic;