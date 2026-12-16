import React, { useState } from 'react'
import axiosApi from '../api/axios';

const Ex12_Header: React.FC = () => {

  const [result, setResult] = useState<string>('');
  const sendHeader = async () => {
    const response = await axiosApi.get(
      '/api/demo/header', {
        headers: {
          'X-User-Id': 'xman2',
          'Authorization': 'Bearer MyToken_DemoToken'
        }
      }
    );
    setResult(JSON.stringify(response.data, null, 2));
  }
  return (
    <div>
      <h2>Ex12. HTTP Header 전송</h2>

      <button onClick={sendHeader}>
        Header 전송
      </button>

      <pre>{result}</pre>
    </div>
  )
}

export default Ex12_Header
