import React from 'react'

const Ex5_ObjectArray: React.FC = () => {
    interface Product {
        ptitle: string;
        pcont: string;
        price: number;
        img: string;
    }
    const products: Product[] = [
        {
            ptitle: "연필꽃이",
            pcont: "신상품 입니다.",
            price: 60000,
            img: "prod1.jpg"
        },
        {
            ptitle: "연필꽃이2",
            pcont: "신상품 입니다.",
            price: 80000,
            img: "prod2.jpg"
        },
        {
            ptitle: "연필꽃이3",
            pcont: "신상품 입니다.",
            price: 90000,
            img: "prod3.jpg"
        }
    ];

    products.push({
        ptitle: "붕어빵",
        pcont: "신상품 입니다.",
        price: 90000,
        img: "menu1.png"
    });

    return (
        <div>
            <p>전체상품수:{products.length}</p>
            {products.map((item, idx) => (
                <div key={idx}>
                    <p>상품명 : {item.ptitle}</p>
                    <p>설명 : {item.pcont}</p>
                    <p>가격 : {item.price.toLocaleString()}원</p>
                    <p>이미지 : {item.img}</p>
                </div>
            ))}
        </div>
    )
}

export default Ex5_ObjectArray