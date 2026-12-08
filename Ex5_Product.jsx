import React from 'react'
import "./product.css";
const Ex5_Product = () => {
    const products =
        [
            {
                img: "images/prod1.jpg",
                pcont: "신상품입니다.",
                price: 60000,
                ptitle: "연필꽂이"
            },
            {
                img: "images/prod2.jpg",
                pcont: "신상품입니다.",
                price: 75000,
                ptitle: "연필꽂이2"
            },
            {
                img: "images/prod3.jpg",
                pcont: "신상품입니다.",
                price: 90000,
                ptitle: "연필꽂이3"
            }
        ]
    return (
        <div id="container">
            <h1>신상품 목록</h1>
            <ul className="prod-list">
                {products.map((product, idx) => (
                    <li key={product.num}>
                        <img src={products[idx].img} alt={product.ptitle} />
                        <div className="caption">
                        <h2>{product.ptitle}</h2>
                        <p>{product.pcont}</p>
                        <p> 가격 : {product.price.toLocaleString()}원</p>
                        <p>출시일:{product.pdate}</p>
                    </div>
                    </li>
                ))}
                {/* <li>
                    <img src="images/prod1.jpg"/>
                    <div class="caption">
                        <h2>Ajax 테스트트</h2>
                        <p>테스트 입니다</p>
                        <p> 가격 : 60,000원</p>
                    </div>
                </li>*/}
            </ul>
        </div>
    )
};

export default Ex5_Product