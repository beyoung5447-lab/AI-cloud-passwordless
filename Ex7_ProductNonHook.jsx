import React from 'react'
import "./product.css";
//부모 컴포넌트인 SuperProduct에서 전달한 products 배열 값을 분해 할당해서 받아낸다.
const Ex7_ProductNonHook = ({products}) => {

  const serverUrl = "http://192.168.0.53:9001/myictstudy";
  console.log("자식 컴포넌트 Props:",products);
  return (
        <div id="container">
            <h1>신상품 목록</h1>
            <ul className="prod-list">
                {
                    products.map((product, idx) => (
                        <li key={idx}>
                            {/* <img src={`images/prod${idx + 1}.jpg`} alt={product.ptitle} /> */}
                            <img
                            src={`${serverUrl}/images/${product.img}`}
                            alt={product.ptitle}/>
                            <div className="caption">
                                <h2>{product.ptitle}</h2>
                                <p>{product.pcont}</p>
                                <p>가격 : {product.price.toLocaleString()}원</p>
                                <p>출시일: {product.pdate}</p>
                            </div>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}

export default Ex7_ProductNonHook