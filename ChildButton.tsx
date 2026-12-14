import React from 'react'
import { ButtonProops } from './ButtonProps'

const ChildButton: React.FC<ButtonProops> = ({onClick}) => {
    console.log("childbutton  버튼 랜더링");
  return (
    <button onClick={onClick} >자식 버튼 클릭
      
    </button>
  )
}

//export default React.memo(ChildButton);
export default ChildButton;