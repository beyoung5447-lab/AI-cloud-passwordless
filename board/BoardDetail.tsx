import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import style from './board.module.css';

const BoardDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  console.log(`id=>${id}`);
  const oriBoardList = JSON.parse(localStorage.getItem('boardList') || '[]');
  const details = oriBoardList.filter(
    (item: any) => String(item.id) === String(id)
  );
  console.log('******************');
  console.log(`id=>${id}`);
  console.log(`상세보기 => ${typeof id} || ${details}`);
  console.log(details);

  const post = details[0];

  const handleDelete = () => {
    const updatedList = oriBoardList.filter(
      (item: any) => String(item.id) !== String(id)
    );
    localStorage.setItem('boardList', JSON.stringify(updatedList));
    navigate('/board');
  };

  if (!post) {
    return (
      <div className={style.container}>
        <h2>게시글 상세 페이지</h2>
        <p>해당 게시글을 찾을 수 없습니다.</p>
        <Link to="/board" className={style.button}>
          리스트
        </Link>
      </div>
    );
  }

  return (
    <div className={style.container}>
      <h2>게시글 상세 페이지</h2>
      <table className={style.boardTable}>
        <tbody>
          <tr>
            <th>제목</th>
            <td>{post.title}</td>
          </tr>
          <tr>
            <th>작성자</th>
            <td>{post.writer ?? post.author}</td>
          </tr>
          <tr>
            <th>내용</th>
            <td>{post.content}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <th colSpan={2}>
              <button type="button" className={style.button} onClick={handleDelete}>
                삭제
              </button>
              <Link to="/board" className={style.button} style={{ marginLeft: '10px' }}>
                리스트
              </Link>
            </th>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default BoardDetail;