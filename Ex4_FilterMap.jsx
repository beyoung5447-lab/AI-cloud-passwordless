import React from 'react'

const Ex4_FilterMap = () => {
  const fruits = [
    "사과", "바나나", "딸기",
    "포도", "수박", "청사과"
  ];
  const keyword = "망고";
  const res = fruits
    .filter(fruit => fruit.includes(keyword))
    .map((fruit, index) => {
      let color = "black";

      if (fruit === "사과") {
        color = "red";
      } else if (fruit === "바나나") {
        color = "yellow";
      } else if (fruit === "딸기") {
        color = "pink";
      } else if (fruit === "포도") {
        color = "purple";
      } else if (fruit === "수박") {
        color = "green";
      } else if (fruit === "청사과") {
        color = "lightgreen";
      } else {
        color = "black";
      }

      return (
        <li
          key={index}
          style={{ color: color, fontSize: "24px", fontWeight: "bold", margin: "10px" }}
        >
          {fruit}
        </li>
      );
    });

  return (
    <div>
      <h1>과일 검색 및 색상 적용</h1>
      <h3>검색어 : {keyword || "전체"}</h3>
      <h3>검색 결과 : {res.length}개</h3>
      {/* 검색 결과가 없는 경우 */}
      {res.length === 0 && <p>검색 결과가 없습니다.</p>}
    </div>
  );
};

export default Ex4_FilterMap;