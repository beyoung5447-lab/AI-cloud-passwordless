//SuperProduct.jsx
import React,{Component} from 'react'
import Ex7_ProductNonHook from './Ex7_ProductNonHook';

class SuperProduct extends Component{
    //State 상태선언
    //상품을 저장하기 위한 배열 - fetch then에서 받은 데이터 
    state = {
        products:[]
    }
    // 컴포넌트가 화면에 마운트된 후에 호출 
    // window.onload = function() {} 브라우저가 모두 로딩 될 때 까지 기다린다.
    // componentDidMount : 컴포넌트만 기다린다.
    componentDidMount(){
        const url ="http://192.168.0.53:9001/myictstudy/api/products";
        fetch(url)
        .then(res =>{
            if(!res.ok){
                throw new Error("Http 오류"+res.status);
            }
            return res.json();
        })
        .then(
            productList => {
                console.log("서버 응답 :", productList);
                //state에는 값을 저장할 때는 setState() 사용해서 상태를 저장, 변경
                //상태 변경 -> React에서 재랜더링!
                this.setState({
                    products : productList
                })
            
            }
        )
        .catch(err => {
            console.error("에러 발생 :", err);
        })
    }
    // 랜더링을 다시 시작 - 호출 했기 때문에 당연히 랜더링 
    render() {
        console.log("SuperProduct 렌더링 :", this.state.products);
        return (
            <div>
                <Ex7_ProductNonHook products={this.state.products}/>
            </div>
        )
    }
}
export default SuperProduct