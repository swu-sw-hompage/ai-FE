import jeongYeonwoo from '../assets/images/faculty/jeong-yeonwoo.jpg'
import hongHelen from '../assets/images/faculty/hong-helen.jpg'
import leeHansang from '../assets/images/faculty/lee-hansang.jpg'
import kimHyeryeon from '../assets/images/faculty/kim-hyeryeon.jpg'

// 교수진 페이지에 그룹(전임교수 → 연구교수)과 교수님을 이 순서 그대로 표시한다. homepage는 있는 교수님만 적는다.
// career는 '학위 및 경력' 칸이다. 첫 줄은 최종 학위(영어 표기), 그 아래는 핵심 경력.
// 빈 문자열('')은 '입력 예정'으로 보인다. 연구 분야는 교수님께 받은 영문 표기를 쓴다.
export const FACULTY_GROUPS = [
  {
    label: '전임교수',
    members: [
      {
        name: '정연우',
        position: '조교수',
        email: 'jeongyw@swu.ac.kr',
        career: ['Sogang University, Ph.D.', 'Dnotitia, Vector Platform Engineer', 'IBM Korea, Cloud Engineer'],
        research: 'Vector Database, Scalable Data Platform, AI System',
        homepage: 'https://scap.swu.ac.kr',
        photo: jeongYeonwoo,
      },
      {
        name: '홍헬렌',
        position: '교수',
        email: 'hlhong@swu.ac.kr',
        career: [
          'Ewha University, Ph.D.',
          '국가인공지능전략위원회 글로벌협력분과 위원',
          'SPIE Medical Imaging 국제학술대회 CAD Conference Committee Member',
          '서울대학교 전기컴퓨터공학부 BK 계약교수',
          '독일 프라운호퍼 컴퓨터그래픽스연구소(Fraunhofer IGD, Darmstadt) 방문연구원',
        ],
        research: 'Medical AI, Multimodal Large Language Models, AI Safety and Trustworthiness',
        homepage: 'https://sites.google.com/view/vcmilab/home',
        photo: hongHelen,
      },
    ],
  },
  {
    label: '연구교수',
    members: [
      {
        name: '이한상',
        position: '연구교수',
        email: 'hansanglee@swu.ac.kr',
        career: [
          'KAIST, Ph.D. in Electrical Engineering',
          '서울여자대학교 미래산업융합연구소 연구교수 (2025–현재)',
          '한국과학기술원 정보전자연구소 박사후연구원 (2019–2025)',
        ],
        research: 'Computer Vision, Multimodal AI, Medical Video Analysis',
        homepage: 'https://thehansanglee.github.io',
        photo: leeHansang,
      },
      {
        name: '김혜련',
        position: '연구교수',
        email: 'hrkim@swu.ac.kr',
        career: [
          "Ewha Women's University, Ph.D.",
          '고려대학교 연구교수',
          'Dell Inc.(Texas, USA), System Engineer Advisor',
        ],
        research: 'Medical AI, Multimodal Large Language Models',
        photo: kimHyeryeon,
      },
    ],
  },
]
