import React from 'react'

const ChildC = (props) => {
  
  console.log("ChildC Props :", props);

  const { propA, propB, propC } = props;

  console.log("propA :", propA);
  console.log("propB :", propB);
  console.log("propC :", propC);

  return (
    <div>
      <p>Prop A : {propA}</p>

      {propB && <p>Prop B : {propB}</p>}

      {propC && <p>Prop C : {propC}</p>}
    </div>
  )
}

export default ChildC
