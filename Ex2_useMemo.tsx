import React, { useMemo, useState } from 'react'

interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
}

const dummyProducts: Product[] = Array.from({ length: 10000 }, (_, i) => ({
    id: i + 1,
    name: `상품${i + 1}`,
    category: i % 3 === 0 ? '전자기기' : i % 3 === 1 ? '의류' : '식품',
    price: Math.floor(Math.random() * 100000) + 1000,
}));

const filterProducts = (products: Product[], searchKeyword: string, cat: string): Product[] => {
    console.log("상품 필터링 연산 실행");
    
    for (let i = 0; i < 9000000; i++) { }
    return products.filter(p => {
        const matchSearch = p.name.includes(searchKeyword);
        const matchCategory = cat === '' || p.category === cat;
        return matchSearch && matchCategory;
    })
}
const Ex2_useMemo: React.FC = () => {

    const [search, setSearch] = useState<string>('');
    const [category, setCategory] = useState<string>('');
    const [toggle, setToggle] = useState<boolean>(false);

    console.log("컴포넌트 Rendering...");
  
    const processProducts = useMemo(() => {
        return filterProducts(dummyProducts, search, category);
    }, [search, category])
    return (
        <div style={{
            backgroundColor: toggle ? 'black' : 'white',
            color: toggle ? 'white' : 'black',
            transition: 'background-color 0.2s',
            padding: '20px', minHeight: '100vh'
        }}>
            <h2>useMemo 사용 여부 차이</h2>
            <p>데이터 갯수 : <b>{dummyProducts.length.toLocaleString()} 개</b></p>
            <div style={{

                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                marginBottom: '20px'

            }}>

                <input
                    type="text"
                    placeholder="상품명 검색"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{ padding: '8px', fontSize: '16px' }}
                />

                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    style={{
                        padding: '8px',
                        fontSize: '16px',
                        color: 'black'
                    }}
                >

                    <option value="">전체 카테고리</option>
                    <option value="전자기기">전자기기</option>
                    <option value="의류">의류</option>
                    <option value="식품">식품</option>

                </select>

                <button onClick={() => setToggle(prev => !prev)}>
                    다크모드 토글
                </button>
                <hr />
                <h3>검색 결과 ({processProducts.length}건)</h3>
                <div style={{ overflow: 'auto', border: '1px solid white', maxHeight: '400px' }}>
                    <table style={{
                        width: '100%', borderCollapse: 'collapse',
                        textAlign: 'left'
                    }}>
                        <thead>
                            <tr>
                                <th style={{ padding: '8px' }}>번호</th>
                                <th style={{ padding: '8px' }}>상품명</th>
                                <th style={{ padding: '8px' }}>종류</th>
                                <th style={{ padding: '8px' }}>가격</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                processProducts.map((e, i) => (
                                    <tr key={e.id} style={{ borderBottom: '1px solid white' }}>
                                        <td style={{ padding: '8px' }}>{e.id}</td>
                                        <td style={{ padding: '8px' }}>{e.name}</td>
                                        <td style={{ padding: '8px' }}>{e.category}</td>
                                        <td style={{ padding: '8px' }}>{e.price.toLocaleString()}원</td>
                                    </tr>
                                ))

                            }
                        </tbody>

                    </table>
                </div>
            </div>

        </div>
    )
}

export default Ex2_useMemo
