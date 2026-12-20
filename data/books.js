export const genres = { novel: '소설', essay: '에세이', it: 'IT', poetry: '시' };

// 예시 책과 저자는 모두 가상이며, 평점과 읽음 상태는 초기값이다.
const books = [
  {
    id: 1,
    genre: 'novel',
    title: '여름의 끝에서',
    author: '정해원',
    rating: 5,
    isRead: true,
    description:
      '8월의 마지막 주, 연우는 오래 비워 둔 바닷가 집으로 돌아온다. 우편함에서 십 년 전 친구가 보낸 편지를 발견한 그는 편지에 그려진 지도를 따라 길을 나선다.',
  },
  {
    id: 2,
    genre: 'essay',
    title: '작은 것들의 온도',
    author: '이수림',
    rating: 4,
    isRead: false,
    description:
      '식탁에 떨어지는 햇살과 단골 빵집의 작은 의자. 매일 지나치는 물건들 앞에 잠시 멈춰 쓴 서른 편의 산문을 모았다.',
  },
  {
    id: 3,
    genre: 'it',
    title: '생각하는 코드',
    author: '김도현',
    rating: 4,
    isRead: true,
    description:
      '하나의 기능을 여러 가지 방법으로 구현하며 코드에 담긴 설계의 이유를 살펴본다. 작은 함수에서 시작해 읽기 쉬운 프로그램을 만드는 과정을 따라간다.',
  },
  {
    id: 4,
    genre: 'poetry',
    title: '밤을 걷는 마음',
    author: '한서우',
    rating: 5,
    isRead: false,
    description:
      '불 꺼진 상점과 늦은 버스, 집으로 걸어가는 두 사람의 그림자. 고요한 도시가 건네는 말을 짧은 시에 담았다.',
  },
  {
    id: 5,
    genre: 'novel',
    title: '오후 네 시의 정원',
    author: '윤하진',
    rating: 3,
    isRead: false,
    description:
      '정원사가 떠난 뒤에도 매일 오후 네 시면 꽃에 물을 주는 사람이 있다. 정원을 물려받은 세 자매가 그 사람을 기다리며 묻어 두었던 이야기를 나눈다.',
  },
  {
    id: 6,
    genre: 'it',
    title: '인터페이스의 원리',
    author: '박지안',
    rating: 4,
    isRead: true,
    description:
      '사용자가 길을 잃는 화면에는 어떤 공통점이 있을까? 입력창과 목록, 탐색 메뉴를 차례로 고쳐 보며 사용자의 행동과 화면의 관계를 알아본다.',
  },
  {
    id: 7,
    genre: 'essay',
    title: '혼자 걷는 연습',
    author: '문예진',
    rating: 4,
    isRead: false,
    description:
      '낯선 동네를 하루에 한 골목씩 걸었다. 혼자 있는 시간을 조금씩 즐기게 된 계절의 기록이다.',
  },
  {
    id: 8,
    genre: 'poetry',
    title: '먼 바다의 편지',
    author: '서지후',
    rating: 5,
    isRead: true,
    description:
      '멀리 있는 사람에게 보내지 못한 문장들이 모여 편지가 되었다. 파도가 들어오고 나가는 시간에 맞춰 읽는 시집.',
  },
];
export default books;
