import "./myarray.css"
const MyArray = () =>{

  const boardV = [
    {num:1,title:"안녕하세요1",writer:"테스형",
      img:"images/prod1.jpg"},
    {num:2,title:"안녕하세요2",writer:"오스형",
      img:"images/prod2.jpg"},
    {num:3,title:"안녕하세요3",writer:"겨스형",
      img:"images/prod3.jpg"}
  ];
  return(
    <div id='const'>
      <h1>게시물 리스트</h1>
      {/*자바스크립트  map을 활용해서 출력하기,{배열.map}((board,index)=>(jsx 표기)) 
      jsx에서는 class란 속성 -> className**** */}
      {boardV.map((board,index)=>(
        <div key={index} className="mydiv">
          <p>번호 : {board.num}</p>
          <p>제목 : {board.title}</p>
          <p>작성자 : {board.writer}</p>
          <p>이미지 : <img src={board.img} alt={board.title}/></p>
        </div>
      ))}
    </div>
  );
}
export default MyArray;
