import React from 'react'

const Ex6_ProductNonHook = () => {

let products = [];
const serverUrl = "http://192.168.0.53:9001/myictstudy";
const url = `${serverUrl}/api/products`;

const renderProducts = (productList) => {
  console.log("renderProducts 호출됨:", productList);
};

fetch(url).then(res => res.json())
  .then(productList => {
    console.log(`productList : ${productList}`);
    console.log(`productList : ${productList[0].ptitle}`);
    console.log(`productList : ${productList[0].img}`);
    products = productList;
    console.log("서버 응답 데이터",products);
    renderProducts(productList);
  }).catch(err => {
    console.error("에러발생", err);
  })

return (
  <div id="container">
    <h1>신상품 목록</h1>
    <ul className="prod-list">
      {
        products.map((product, idx) => (
          <li key={product.num}>
           {/*<img src={`images/prod${idx + 1}.jpg`} alt={product.ptitle} />*/}
           <img
  src={`${serverUrl}/images/${product.img}`}
  alt={product.ptitle}
/>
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

export default Ex6_ProductNonHook