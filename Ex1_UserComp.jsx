import React from 'react'
//const Ex1_UserComp = (props) => {
 //   console.log("전달받은 props",props)
const Ex1_UserComp = ({name,age}) => {
   // const {name,age} = props;
  return (
    <div>
        <h1>컴포넌트의  props</h1>
        <p>1) name:{name} / Age:{age}</p>
         <p>2)name:{name} / Age:{age}</p>
    </div>
  )
}

export default Ex1_UserComp