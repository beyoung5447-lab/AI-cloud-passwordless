import React from 'react'
import Card from './Card'

const ProductCard: React.FC = () => {
    return (
        <Card title='맥북프로' backgroundColor='skyblue'>
            <p>Apple의 고성능 노트북입니다.</p>
            <p>가격 : 3,500,000</p>
        </Card>
    )
}

export default ProductCard