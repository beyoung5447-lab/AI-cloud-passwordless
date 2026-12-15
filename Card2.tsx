import React from 'react'

interface MyProps {
  name?: string;
  age?: number;
  img?: string;
  addr?: string;
  grade?: string;
  backgroundColor?: string;
  children?: React.ReactNode;
}

const Card2: React.FC<MyProps> = ({ name, age, img, addr, grade, backgroundColor = "white", children }) => {
    let res = '';
    if (grade === 'A') {
        res = '우수 사원'
    } else {
        res = '일반 사원'
    }
    return (
        <div style={{
            margin: 8, padding: 8, borderRadius: 8,
            boxShadow: "0px 0px 4px grey", backgroundColor: backgroundColor || "white"
        }}>
            <p>나의 이름은 <span style={{ color: 'white' }}>{name}</span> 입니다</p>
            {age !== undefined && (
                <p>
                    나이는 <span style={{ color: 'red' }}>{age}</span> 이며
                    <span style={{ color: 'red' }}>{age > 19 ? "성년" : "미성년"}</span> 입니다.
                </p>
            )}
            {img && <p><img src={img} style={{width:'100px'}}/></p>}
            {addr && <p>사는 곳 : <span style={{color:'red'}}>{addr}</span></p>}
            {grade && <p>{grade}는 <span style={{color:'red'}}>{res}</span> 입니다.</p>}
            <div>{children}</div>
        </div>
    )
}

export default Card2