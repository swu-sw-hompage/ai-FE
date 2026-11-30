import jeongYeonwoo from '../assets/images/faculty/jeong-yeonwoo.jpg'
import hongHelen from '../assets/images/faculty/hong-helen.jpg'

// 교수진 페이지에 이 순서 그대로 표시된다. homepage는 있는 교수님만 적는다.
// career는 '학위 및 경력' 칸이다. 첫 줄은 최종 학위(영어 표기), 그 아래는 경력 2~3개.
// 빈 문자열('')은 '입력 예정'으로 보인다. 교수님께 내용을 받으면 채운다.
export const FACULTY = [
  {
    name: '정연우',
    position: '조교수',
    email: 'jeongyw@swu.ac.kr',
    career: ['Sogang University, Ph.D.', '', '', ''],
    research: '데이터베이스, 인공지능 시스템',
    homepage: 'https://scap.swu.ac.kr',
    photo: jeongYeonwoo,
  },
  {
    name: '홍헬렌',
    position: '교수',
    email: 'hlhong@swu.ac.kr',
    career: ['Ewha University, Ph.D.', '', '', ''],
    research: '인공지능 및 영상분석',
    homepage: 'https://sites.google.com/view/vcmilab/home',
    photo: hongHelen,
  },
]
