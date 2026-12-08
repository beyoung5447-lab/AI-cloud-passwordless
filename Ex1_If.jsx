const Ex1_If = () => {
const isLogin = true;
let result;

if (isLogin) {
    console.log(`isLogin:${isLogin}`);
    result=<p>isLogin=로그인 성공</p>
  } else {
    console.log(`isLogin:${isLogin}`);
    result=<p>isLogin=로그인 실패</p>
  }
  return(
    <div>
        <h1>삼항 연산자</h1>
        <hr />
        isLogin갑:{isLogin} / {String(isLogin)}
        
        {isLogin ? <p>isLogin= 로그인 성공</p>:<p>isLogin=로그인실패</p>}
        <hr />
      isLogin값 : {isLogin} / {String(isLogin)}
      {/* 삼항 연산자를 이용한 조건부 렌더링 */}
      {isLogin ? <p>isLogin = 로그인 성공</p> : <p>isLogin = 로그인 실패</p>}
      <hr />
      <h2>if else문을 사용해서 저장한 값</h2>
      <>{result}</>
       <hr />
       <h2>&&연산자</h2>
       <span>조건이 참인 경우에만 특정  JSX 요소를 출력 하고 싶을때</span>
       {isLogin &&<p>로그인 완료!</p>}
    </div>
    )  
}


export default Ex1_If;