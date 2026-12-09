import React from 'react'
import ChildC from './childC';

const ParentA = () => {
    const dataA = "부모A의 데이터 A";
    const dataB = "부모A의 데이터 B";
    return (
        <>
            <h1>ParentA</h1>
            <ChildC propA={dataA} propB={dataB} />
        </>
    )
}

export default ParentA