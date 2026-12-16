import { send } from 'process';
import React, { useState } from 'react'
import axiosApi from '../api/axios';
import { MyMember } from './MyMember';

const Ex6_PostJson: React.FC = () => {
    const [member, setMember] = useState<MyMember>({
        id: 1, name: '', age: 20, email: 'tess@ictpass.com'
    });
    const [result, setResult] = useState<MyMember | null>(null);
    const sendData = async()=>{
const response = await axiosApi.post<MyMember>('/api/demo/post/json',member);
setResult(response.data);
    }
    return (
        <div>
            <h2>JSON 객체 전송</h2>
            <p>
          이름 : <input type="text" name="name" value={member.name} onChange={e=>setMember(
            {...member,name:e.target.value}
          )} />
        </p>
        <p>
          나이 : <input type="number" name="age" value={member.age} onChange={e=>setMember(
            {...member,age:Number(e.target.value)}
          )} />
        </p>
        <button onClick={sendData}>JSON 전송</button>
        <h3>서버의 응답</h3>
        <pre>{JSON.stringify(result,null,2)}</pre>
        </div>
    )
}
export default Ex6_PostJson;