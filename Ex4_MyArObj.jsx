import React from 'react';
import './myarr.css';
import prod1 from '../images/prod1.jpg';
import prod2 from '../images/prod2.jpg';
import prod3 from '../images/prod3.jpg';

const Ex4_MyArObj = () => {
  const boardV = [
    {
      num: 1,
      title: '안녕하세요1',
      writer: '테스형',
      img: prod1,
    },
    {
      num: 2,
      title: '안녕하세요2',
      writer: '오스형',
      img: prod1, // prod2를 원하시면 prod2로 변경
    },
    {
      num: 3,
      title: '안녕하세요3',
      writer: '겨스형',
      img: prod3,
    },
  ];

  return (
    <div id="const">
      <h1>게시물 리스트</h1>
      {boardV.map((board, index) => (
        <div key={index} className="mydiv">
          <p>번호 : {board.num}</p>
          <p>제목 : {board.title}</p>
          <p>작성자 : {board.writer}</p>
          <img src={board.img} alt={board.title} width="150" />
        </div>
      ))}
    </div>
  );
};

export default Ex4_MyArObj;