import React, { useEffect, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';

interface DiaryEntry {
    image: string;
    movieimg: string;
    text: string;
    title: string;
}

interface MyBookProps {
    width: number;
    height: number;
    style?: React.CSSProperties;
    className?: string;
    showCover?: boolean;
    autoSize?: boolean;
    maxShadowOpacity?: number;
    mobileScrollSupport?: boolean;
    usePortrait?: boolean;
    children?: React.ReactNode;
}

// 서버 연결 실패 또는 기본값으로 사용할 초기 데이터
const fallbackData: DiaryEntry[] = [
    {
        image: "images/bg1.png",
        movieimg: "images/yujimin01.png",
        text: "오늘은 강가를 걸었다. 물소리가 너무 좋았다.\n정말 재미 있었다. 아! 행복하다. 오늘의 내용은 다이어리 플립 라이브러리를 사용합니다\n",
        title: "영화1"
    },
    {
        image: "images/bg2.png",
        movieimg: "images/yujimin02.png",
        text: "밤에 거리를 걸어 보았다. 하루가 정말 보람되었다.",
        title: "영화2"
    },
    {
        image: "images/bg3.png",
        movieimg: "images/yujimin03.png",
        text: "도서관에서 책을 읽었다. 마음이 차분해졌다.",
        title: "영화3"
    },
    {
        image: "images/bg4.png",
        movieimg: "images/yujimin04.png",
        text: "오늘은 비가 내렸다. 그래도 복습은 열심히 했다.",
        title: "영화4"
    },
    {
        image: "images/bg5.png",
        movieimg: "images/yujimin05.png",
        text: "오늘은 비가 내렸다. 내일도 복습은 열심히 하겠다.",
        title: "영화5"
    }
];

const DIARY_API_URL = "http://192.168.05.5/diarydata";

const FlipBook = HTMLFlipBook as unknown as React.ComponentType<MyBookProps>;

const Diary: React.FC = () => {
    const [diaryList, setDiaryList] = useState<DiaryEntry[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const fetchDiaryData = async () => {
            try {
                setLoading(true);
                setErrorMsg(null);

                const response = await fetch(DIARY_API_URL);
                if (!response.ok) {
                    throw new Error(`서버 응답 오류 (상태 코드: ${response.status})`);
                }

                const data = await response.json();
                const list: DiaryEntry[] = Array.isArray(data)
                    ? data
                    : Array.isArray(data?.diarydata)
                        ? data.diarydata
                        : [];

                if (isMounted) {
                    setDiaryList(list.length > 0 ? list : fallbackData);
                }
            } catch (err) {
                console.warn("다이어리 서버 데이터 로드 실패, 기본 데이터를 사용합니다:", err);
                if (isMounted) {
                    setErrorMsg("서버에서 데이터를 불러오지 못해 기본 샘플 데이터를 표시합니다.");
                    setDiaryList(fallbackData);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchDiaryData();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <h2>Diary</h2>

            {loading && <p style={{ color: '#666' }}>다이어리를 불러오는 중입니다...</p>}

            {!loading && errorMsg && (
                <p style={{ color: '#d97706', fontSize: '14px', margin: '8px 0' }}>
                    {errorMsg}
                </p>
            )}

            {!loading && diaryList.length > 0 && (
                <div
                    style={{
                        width: '620px',
                        maxWidth: '95vw',
                        margin: '20px auto',
                        overflow: 'hidden',
                        borderRadius: '10px',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
                    }}
                >
                    <FlipBook
                        width={300}
                        height={400}
                        showCover={true}
                        autoSize={true}
                        mobileScrollSupport={true}
                        maxShadowOpacity={0.2}
                        usePortrait={true}
                        style={{}}
                    >
                        {diaryList.flatMap((entry, idx) => [
                            // 이미지 페이지
                            <div
                                key={`img-${idx}`}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    backgroundColor: '#fff',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    overflow: 'hidden'
                                }}
                            >
                                <img
                                    src={entry.image}
                                    alt={`${entry.title} 배경 이미지`}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                            </div>,

                            // 텍스트 + 영화 이미지 페이지
                            <div
                                key={`txt-${idx}`}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    backgroundColor: '#fff',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '20px',
                                    boxSizing: 'border-box',
                                    fontSize: '16px'
                                }}
                            >
                                <div style={{ width: '100%' }}>
                                    <h3 style={{ margin: '0 0 10px 0' }}>{entry.title}</h3>
                                    <p
                                        style={{
                                            margin: 0,
                                            whiteSpace: 'pre-line',
                                            lineHeight: 1.5,
                                            textAlign: 'left'
                                        }}
                                    >
                                        {entry.text}
                                    </p>
                                </div>

                                <img
                                    src={entry.movieimg}
                                    alt={`${entry.title} 이미지`}
                                    style={{
                                        width: '100%',
                                        maxHeight: '210px',
                                        objectFit: 'contain',
                                        marginTop: '12px'
                                    }}
                                />
                            </div>
                        ])}
                    </FlipBook>
                </div>
            )}
        </div>
    );
};

export default Diary;