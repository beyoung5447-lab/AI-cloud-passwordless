import React from 'react'

const Ex6_FilterMap: React.FC = () => {

   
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
   
    products.push(
        {
            ptitle: "연꽃",
            pcont: "신상품 입니다.",
            price: 100000,
            img: "prod5.jpg"
        }
    )
 
   const keyword: string = "연필";
   const minPrice: number = 70000;  
   
   const searchProducts: Product[] = products.filter((e) => {
    return e.ptitle.includes(keyword);
});

const priceProducts: Product[] = searchProducts.filter((e) => {
    return e.price >= minPrice;
});

    return (
        <div>

            <h1>TypeScript Filter와 Map</h1>
            <h2>1. 전체 상품</h2>
            <ul>
                {products.map((product, idx) => (
                    <li key={idx}>
                        {product.ptitle} /
                        {product.price.toLocaleString()}원
                    </li>
                ))}
            </ul>
            <hr />
            <h2>2. 상품명 검색</h2>
            <p>검색어 : {keyword}</p>
            <p>검색 결과 : {searchProducts.length}개</p>
            <ul>
                {searchProducts.map((product, idx) => (
                    <li key={idx}>
                        {product.ptitle}
                    </li>

                ))}
            </ul>
            <hr />
            <h2>3. 가격 검색</h2>
            <p>
                최소 가격 : {minPrice.toLocaleString()}원
            </p>
            <ul>
                {priceProducts.map((product, idx) => (

                    <li key={idx}>
                        {product.ptitle} /
                        {product.price.toLocaleString()}원
                    </li>

                ))}
            </ul>
       

        </div>
        
    )
}

export default Ex6_FilterMap