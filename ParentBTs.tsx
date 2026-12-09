import React from 'react'

import ChildTs from './childTs';

const ParentBTs = () => {
  const dataA = "부모B의 데이터 A";
  const dataC = "부모B의 데이터 C";
  return (
    <>
      <h1>ParentB</h1>
      <ChildTs propC={dataC} />
    </>
  )
}
export default ParentBTs
