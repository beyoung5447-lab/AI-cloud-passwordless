import React from 'react'
import UserCompTs from './UserCompTs'

const SuperUserCompTs: React.FC = () => {
  //Ex1_SuperUserComp에서 테스트 한 것처럼 동일하게 테스트를 해본다.(핵심)
  return (
    <div>
      {/* 정상적인 Props 전달 */}
      <UserCompTs name='테스형' age={20}/>
      
    </div>
  )
}

export default SuperUserCompTs
