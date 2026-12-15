import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import { BoardItem, boardList as dummyBoardList } from './BoardData';
import style from './board.module.css';

const BoardList: React.FC = () => {
  
    const [boardList, setBoardList] = useState<BoardItem[]>([]);

    useEffect(() => {
       
       // setBoardList(dummyBoardList);
const data = localStorage.getItem("boardList");
if(data){
    setBoardList(JSON.parse(data));
}


    }, []);

    return (
        <div className={style.container}>
            <h2>BoardList</h2>
            <table className={style.boardTable}>
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>제목</th>
                        <th>작성자</th>
                    </tr>
                </thead>
                <tbody>
                    {boardList.length === 0 ? (
                        <tr>
                            <td colSpan={3} style={{ textAlign: 'center' }}>
                                등록된 게시글이 없습니다.
                            </td>
                        </tr>
                    ) : (
                        boardList.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>
                                    <Link to={`/board/${item.id}`}>{item.title}</Link>
                                </td>
                                <td>{item.writer}</td>
                            </tr>
                        ))
                    )}
                </tbody>
                <tfoot>
                    <tr>
                        <td colSpan={3} style={{ textAlign: 'center' }}>
                            <Link to="/board/write" className={style.button}>
                                글쓰기
                            </Link>
                        </td>
                    </tr>
                </tfoot>
            </table>
        </div>
    );
};

export default BoardList;