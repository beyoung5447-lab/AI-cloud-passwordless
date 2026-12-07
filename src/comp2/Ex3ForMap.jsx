import React from 'react';

const Ex3ForMap = () => {
  const rows = [];
  for (let i = 0; i < 10; i++) {
    rows.push(
      <p key={i} style={{ display: 'inline-block', margin: 20 }}>
        {i + 1}
      </p>
    );
  }

  const result = [];
  for (let i = 0; i < rows.length; i++) {
    result.push(rows[i]);
  }

  return (
    <>
      <div>Ex3ForMap</div>
      <div>{result}</div>
      <div>{rows}</div>
      <div>{rows.map((e) => e)}</div>
    </>
  );
};

export default Ex3ForMap;
