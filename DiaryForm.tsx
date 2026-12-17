import React, { useState, useEffect } from 'react'
import styles from './diary.module.css';
import axiosApi from '../../api/axiosApi';
const DiaryForm: React.FC = () => {
    const [title, setTitle] = useState<string>('');
    const [text, setText] = useState<string>('');
    //업로드 2개
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [movieFile, setMovieFile] = useState<File | null>(null);
    //미리보기 처리할 꺼
    const [imagePreview, setImagePreview] = useState<string>('');
    const [moviePreview, setMoviePreview] = useState<string>('');
    //진행 여부
    const [loading, setLoading] = useState<boolean>(false);
    //리셋일 때 값 초기화
    const handleReset = () => {
        setTitle('');
        setText('');
        setImageFile(null);
        setMovieFile(null);
    };
    // 해당 이미지를 미리보기 - 추적대상  imageFile -> imagePreview
    useEffect(() => {
        if (!imageFile) {
            setImagePreview('');
            return;
        }
        //FileReader 및 리스너 자바스크립트에서 파일객체
        const url = URL.createObjectURL(imageFile);
        setImagePreview(url);
        // useEffect에 return은 cleanup
        return () => {
            URL.revokeObjectURL(url);
        }
    }, [imageFile]);

    useEffect(() => {
        if (!movieFile) {
            setMoviePreview('');
            return;
        }
        const url = URL.createObjectURL(movieFile);
        setMoviePreview(url);
        return () => {
            URL.revokeObjectURL(url);
        }
    }, [movieFile]);
    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        //입력 유효성 체크
        if (!title.trim()) {
            alert('제목을 입력하세요.');
            return;
        }
        if (!text.trim()) {
            alert('제목을 입력하세요.');
            return;
        }
        if (!imageFile) {
            alert('제목을 입력하세요.');
            return;
        }
        if (!movieFile) {
            alert('제목을 입력하세요.');
            return;
        }
        const formData = new FormData();
        //값을 저장
        formData.append('title', title.trim());
        formData.append('text', text.trim());
        //이미지 파일
        formData.append('imageFile', imageFile);
        formData.append('movieFile', movieFile);
        try {
            setLoading(true);
            const response = await axiosApi.post('/api/diaries', formData);
            console.log(response.data);
            alert("다이어리 등록 성공!");
            handleReset();
        } catch (error) {
            console.log(error);
            alert("다이어리 등록 실패");
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2>Diary Write</h2>
                <p>오늘의 소중한 이야기를 기록하세요.</p>
            </div>
            <form onSubmit={handleSubmit} onReset={handleReset} className={styles.form}>
                {/* 제목 입력 */}
                <div className={styles.formGroup}>
                    <label htmlFor="title">다이어리 제목</label>
                    <input id="title" type="text" value={title} maxLength={200}
                        placeholder="제목을 입력하세요."
                        onChange={e => setTitle(e.target.value)} />
                </div>

                {/* 내용 입력 */}
                <div className={styles.formGroup}>
                    <label htmlFor="text">다이어리 내용</label>
                    <textarea id="text" value={text} maxLength={4000}
                        placeholder="오늘의 이야기를 작성하세요."
                        onChange={e => setText(e.target.value)} />
                </div>

                {/* 이미지 등록 영역 */}
                <div className={styles.imageGroup}>
                    {/* 배경 이미지 */}
                    <div className={styles.formGroup}>
                        <label htmlFor="imageFile">배경 이미지</label>
                        <input id="imageFile" type="file"
                            accept=".jpg,.jpeg,.png,.gif,.webp"
                            onChange={e => setImageFile(e.target.files?.[0] ?? null)} />
                        <div className={styles.preview}>
                            {imagePreview ? (
                                <img src={imagePreview} alt="배경 이미지" />
                            ) : (
                                <span>배경 이미지 미리보기</span>
                            )}
                        </div>
                    </div>

                    {/* 내용 이미지 */}
                    <div className={styles.formGroup}>
                        <label htmlFor="movieFile">내용 이미지</label>
                        <input id="movieFile" type="file"
                            accept=".jpg,.jpeg,.png,.gif,.webp"
                            onChange={e => setMovieFile(e.target.files?.[0] ?? null)} />
                        <div className={styles.preview}>
                            {moviePreview ? (
                                <img src={moviePreview} alt="내용 이미지" />
                            ) : (
                                <span>내용 이미지 미리보기</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* 버튼 영역 */}
                <div className={styles.buttonGroup}>
                    <button type="submit" className={styles.submitButton} disabled={loading}>
                        {loading ? '등록 중...' : '다이어리 등록'}
                    </button>
                    <button type="reset" className={styles.resetButton} disabled={loading}>
                        초기화
                    </button>
                </div>
            </form>
        </div>
    )
}

export default DiaryForm