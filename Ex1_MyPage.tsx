import React, { useEffect, useState } from 'react'
import Ex1_Layout from './Ex1_Layout';

interface MyInfo {
  name?: string,
  age?: number;
}

const Ex1_MyPage: React.FC<MyInfo> = () => {
  const [myinfo, setMyInfo] = useState<MyInfo>({ name: '', age: 0 });
 
  useEffect(() => {
    const myobj = {
      name: '테스형', age: 20
    }
    setMyInfo(myobj);
  }, []);
  return (
    <Ex1_Layout>
      <h2>여기는 {myinfo.name}님 마이페이지</h2>
      <p>나의 나이는 {myinfo.age}</p>
    </Ex1_Layout>
  )
}

export default Ex1_MyPage
