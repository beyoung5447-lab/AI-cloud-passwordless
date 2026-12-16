import React, { useState } from 'react';
import axiosApi from '../api/axios';

interface GetResult {
  message: string;
  name: string;
  age: number;
}

const Ex1_Get: React.FC = () => {
  const [result, setResult] = useState<GetResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getData = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axiosApi.get<GetResult>('/api/demo/get');
      console.log('전체 응답 객체:', response);
      console.log('실제 데이터:', response.data);
      console.log(response.status)
      console.log(response.headers)
      console.log(response.config)
      console.log(response.statusText)
    setResult(response.data);
    } catch (err) {
      console.error('GET 요청 에러:', err);
      setError('데이터를 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>기본 겟 요청</h2>
      <button onClick={getData} disabled={loading}>
        {loading ? '불러오는 중...' : '겟 요청'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {result && (
        <div style={{ marginTop: '12px' }}>
          <p>메시지 : {result.message}</p>
          <p>이름 : {result.name}</p>
          <p>나이 : {result.age}</p>
        </div>
      )}
    </div>
  );
};

export default Ex1_Get;