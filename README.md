# 나의 책장

도서를 검색하고 읽음 상태와 개인 별점을 관리하는 Next.js 프로젝트입니다. 기본 데이터는 예시용 가상 도서 8권입니다.

## 실행

Node.js 22 또는 24와 npm이 있는 환경에서 이 README와 package.json이 있는 폴더를 엽니다.

```sh
npm ci
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다. 개발 서버를 종료한 뒤 아래 명령으로 배포용 빌드를 확인합니다.

```sh
npm run build
npm start
```

## 수업 실습과 연결

| 실습 | 파일과 기능 |
| --- | --- |
| 12주차 이벤트와 State | app/page.js에서 받은 initialBooks를 components/BookShelf.js로 전달합니다. 제목과 선택 장르를 함께 적용해 결과와 권수를 계산합니다. |
| 13주차 State 공유 | BookCard와 StarRating이 부모의 콜백을 호출합니다. BookShelf에서 map과 filter로 목록을 바꾸고 전체, 완독 수, 진행률을 다시 계산합니다. |
| 13주차 Effect | 첫 화면에서 저장된 책장을 읽은 뒤 저장을 시작합니다. 책이 전부 삭제된 경우에도 빈 배열을 유지합니다. |
| 14주차 라우팅 | 공통 Header, /about, /books/[id], not-found.js, loading.js, error.js를 사용합니다. |
| 14주차 데이터와 빌드 | lib/books.js에서 기본 도서를 읽습니다. generateStaticParams로 도서 경로를 만들고 generateMetadata로 제목을 지정합니다. |

## 확인 순서

1. 초기 화면에서 전체 8권, 다 읽은 책 4권, 진행률 50%를 확인합니다. IT 탭에서 ‘코드’를 검색한 뒤 검색 결과가 없는 단어도 입력합니다.
2. 전체 보기에서 ‘여름의 끝에서’를 읽는 중으로 바꾸면 3권, 38%가 됩니다. 별점을 바꾸고 제목 링크로 상세 페이지를 확인합니다.
3. 책을 직접 등록하고 새로고침한 뒤 삭제합니다. 직접 등록한 책에는 ‘내가 추가’ 표시가 있고 상세 링크가 없습니다.
4. /books/999 에서 없는 책 안내를 확인합니다. /api/books 는 기본 도서 전체, /api/books?genre=it 는 IT 도서 2권을 반환합니다.

## 데이터 범위

기본 도서 API는 data/books.js의 초기값을 제공합니다. 사용자별 추가, 삭제, 별점, 읽음 상태는 현재 브라우저의 localStorage에만 저장합니다. 사용자가 저장소를 비우면 개인 기록이 사라집니다.
