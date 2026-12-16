import React, { useState } from 'react';
import axiosApi from '../api/axios';

const Ex8_PostMultipart: React.FC = () => {
    const [name, setName] = useState<string>('');
    const [age, setAge] = useState<number>(20);
    const [result, setResult] = useState<string>('');

    const sendData = async () => {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('age', String(age));

        const response = await axiosApi.post(
            '/api/demo/post/multipart',
            formData
        );

        setResult(JSON.stringify(response.data, null, 2));
    };

    return (
        <div>
            <h2>Ex8. Multipart FormData</h2>

            <input
                value={name}
                onChange={e => setName(e.target.value)}
            />

            <input
                type="number"
                value={age}
                onChange={e => setAge(Number(e.target.value))}
            />

            <button onClick={sendData}>FormData 전송</button>

            <pre>{result}</pre>
        </div>
    );
};

export default Ex8_PostMultipart;