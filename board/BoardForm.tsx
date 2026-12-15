import React, { useState } from 'react';
import style from './board.module.css';
import { Link, useNavigate } from 'react-router-dom';
import { BoardItem } from './BoardData';

const BoardForm: React.FC = () => {
  const [title, setTitle] = useState<string>('');
  const [writer, setWriter] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const navigate = useNavigate();

  const boardSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedWriter = writer.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle) {
      alert('제목을 입력해주세요.');
      return;
    }
    if (!trimmedWriter) {
      alert('작성자를 입력해주세요.');
      return;
    }
    if (!trimmedContent) {
      alert('내용을 입력해주세요.');
      return;
    }

    const newBoard: BoardItem = {
      id: Date.now(),
      title: trimmedTitle,
      writer: trimmedWriter,
      content: trimmedContent,
   
    };

    const savedBoardList = localStorage.getItem('boardList');
    const list: BoardItem[] = savedBoardList ? JSON.parse(savedBoardList) : [];
    const newList: BoardItem[] = [newBoard, ...list];
    localStorage.setItem('boardList', JSON.stringify(newList));

    // 실제 API 연동 시 이곳에 fetch 또는 axios 요청을 연결하세요.
    console.log('등록할 게시글:', newBoard);

    alert('저장되었습니다');
    navigate('/board');
  };

  return (
    <div className={style.container}>
      <h2>게시판 글쓰기</h2>
      <form onSubmit={boardSubmit}>
        <table>
          <tbody>
            <tr>
              <th>
                <label htmlFor="title">제목</label>
              </th>
              <td>
                <input
                  id="title"
                  type="text"
                  placeholder="제목을 입력하세요"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </td>
            </tr>
            <tr>
              <th>
                <label htmlFor="writer">작성자</label>
              </th>
              <td>
                <input
                  id="writer"
                  type="text"
                  placeholder="작성자를 입력하세요"
                  value={writer}
                  onChange={(e) => setWriter(e.target.value)}
                />
              </td>
            </tr>
            <tr>
              <th>
                <label htmlFor="content">내용</label>
              </th>
              <td>
                <textarea
                  id="content"
                  rows={10}
                  placeholder="내용을 입력하세요"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </td>
            </tr>
          </tbody>
        </table>

        <div className={style.buttonGroup}>
          <button type="submit" className={style.button}>
            등록하기
          </button>
          <Link to="/board" className={style.button}>
            리스트
          </Link>
        </div>
      </form>
    </div>
  );
};

export default BoardForm;