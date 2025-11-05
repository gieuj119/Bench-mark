# Mobile GPU Benchmark (Simple)

이 프로젝트는 모바일 브라우저에서 동작하는 가벼운 GPU 벤치마크 예제입니다.

포함 파일:
- index.html : 메인 페이지
- style.css  : 간단한 스타일
- shader.js  : vertex / fragment shader 템플릿
- main.js    : WebGL 초기화 및 렌더 루프

사용법:
1. 로컬에서 간단한 HTTP 서버로 서빙하세요 (예: `python -m http.server 8000`)
2. 모바일 브라우저로 접속하여 '시작' 버튼을 누르세요.

주의:
- 브라우저와 기기에 따라 성능과 안정성이 달라질 수 있습니다.
- 높은 해상도/부하 설정은 모바일에서 응답성을 떨어뜨릴 수 있습니다.
