import React, { useEffect, useRef } from 'react';

const Ex4_UseRefFocus: React.FC = () => {
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        nameRef.current?.focus();
    }, []);

    const focusName = () => {
        nameRef.current?.focus();
    };

    const focusEmail = () => {
        emailRef.current?.focus();
    };

    const selectName = () => {
        nameRef.current?.select();
    };

    return (
        <div>
            <h1>useRef DOM 접근</h1>
            <p>이름 : <input type="text" ref={nameRef} placeholder="이름 입력" /></p>
            <p>메일 : <input type="email" ref={emailRef} placeholder="이메일 입력" /></p>
            <hr />
            <button onClick={focusName}>이름 포커스</button>
            <button onClick={focusEmail}>이메일 포커스</button>
            <button onClick={selectName}>이름 전체 선택</button>
        </div>
    );
};

export default Ex4_UseRefFocus;