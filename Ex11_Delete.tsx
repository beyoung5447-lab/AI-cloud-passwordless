import React, { useState } from 'react'
import axios from 'axios'

const Ex11_Delete: React.FC = () => {

  const [id, setId] = useState<number>(1)
  const [result, setResult] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)

  const deleteMember = async () => {
    if (!id || id <= 0) {
      setResult('유효한 ID를 입력하세요.')
      return
    }

    setLoading(true)
    setResult('')

    try {
      
      const res = await axios.delete(`http://localhost:9001/myictstudy/api/demo/delete/1${id}`)
      setResult(
        typeof res.data === 'string'
          ? res.data
          : JSON.stringify(res.data, null, 2)
      )
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setResult(
          error.response
            ? JSON.stringify(error.response.data, null, 2)
            : error.message
        )
      } else {
        setResult('삭제 요청 중 알 수 없는 오류가 발생했습니다.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2>Ex11. DELETE 요청</h2>

      <input
        type="number"
        value={id}
        onChange={e => setId(Number(e.target.value))}
      />

      <button onClick={deleteMember} disabled={loading}>
        {loading ? '삭제 중...' : '삭제'}
      </button>

      <pre>{result}</pre>
    </div>
  )
}

export default Ex11_Delete