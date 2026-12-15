import React from 'react'
import Card2 from './Card2'

const Profile: React.FC = () => {
  return (
   <div >
      <Card2 name="Tess brother" age={18} img='noimage.png'
        backgroundColor="#4ea04e" addr="신촌" grade="A">
        <h1>안녕하세요, 테스형.</h1>
        <h2>여기는 리액트 프로필 페이지 입니다.</h2>
      </Card2>
    </div>
  )
}

export default Profile