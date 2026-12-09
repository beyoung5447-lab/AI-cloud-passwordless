import React from 'react';

const Ex4_Intersection: React.FC = () => {
    type Person = {
        name: string;
        age: number;
    };

    type Job = {
        company: string;
        salary: number;
    };

    type Employee = Person & Job;

    const emp: Employee = {
        name: "테스형",
        age: 20,
        company: "ict",
        salary: 8000,
    };

    // 전개 연산자로 기존 직원 정보 복사 및 일부 속성 수정
    const updatedEmp: Employee = {
        ...emp,
        age: 21,
        salary: 9000,
    };

    interface Address {
        city: string;
        zipcode: string;
    }

    const addr: Address = {
        city: "서울",
        zipcode: "04524",
    };

    // 전개 연산자로 주소 정보 복사 및 속성 추가
    type ExtendedAddress = Address & { detail: string };
    const fullAddr: ExtendedAddress = {
        ...addr,
        detail: "종로구 1가",
    };

    // 대소문자 통일 (Product, Discount, discountRate)
    interface Product {
        ptitle: string;
        pcont: string;
        price: number;
        img: string;
    }

    interface Discount {
        discountRate: number;
    }

    type DiscountProduct = Product & Discount;

    // 기존 객체 이름(product)과 겹치지 않도록 baseProduct로 분리 후 전개 연산자 활용
    const baseProduct: Product = {
        ptitle: "연필꽂이",
        pcont: "신상품 입니다.",
        price: 60000,
        img: "prod1.jpg",
    };

    const product: DiscountProduct = {
        ...baseProduct,
        discountRate: 10,
    };

    const discountPrice: number = product.price * (1 - product.discountRate / 100);

    return (
        <div>
            <h2>Intersection Type (&amp;) &amp; Spread (...)</h2>
            <p>
                직원: {emp.name} ({emp.age}세) / {emp.company} / 연봉: {emp.salary}
            </p>
            <p>
                수정된 직원(...emp): {updatedEmp.name} ({updatedEmp.age}세) / 연봉: {updatedEmp.salary}
            </p>
            <p>
                주소: {addr.city} ({addr.zipcode}) / 상세(...addr): {fullAddr.detail}
            </p>
            <p>
                상품: {product.ptitle} ({product.pcont}) / 정가: {product.price}원 / 할인율: {product.discountRate}% / 할인가: {discountPrice}원
            </p>
            <img src={product.img} alt={product.ptitle} />
        </div>
    );
};

export default Ex4_Intersection;