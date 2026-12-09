# Astra Client download site

Minecraft Java 26.1 / 26.2 / 26.3 / 26.4 · Fabric · Astra Client 0.15.0.

게시 계정: `koyo141013`, 저장소: `astra-client-downloads`.

## GitHub Pages 게시

1. GitHub에 공개 저장소 `astra-client-downloads`를 만듭니다.
2. 이 폴더의 파일을 `.github/workflows/pages.yml`을 포함해 `main` 브랜치에 올립니다.
3. 저장소 Settings → Pages → Source에서 GitHub Actions를 선택합니다.
4. Actions의 Publish Astra download site 실행이 성공하면 `https://koyo141013.github.io/astra-client-downloads/`에 게시됩니다.

GitHub 공식 안내: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 로컬 확인

이 폴더에서 `python -m http.server 4173` 실행 후 http://localhost:4173 접속. JSON 기록을 불러오기 위해 HTTP 서버가 필요합니다.

## 업데이트

실제 새 JAR를 downloads에 넣고 index.html의 버전, 용량, SHA-256, 다운로드 경로를 함께 갱신합니다. 클라이언트의 astra-updates.json을 updates.json으로 복사합니다. main에 푸시하면 Pages 워크플로가 배포합니다. GitHub Releases를 추가하면 다운로드 링크를 해당 릴리스 파일 주소로 바꿀 수 있습니다. 현재 다운로드는 사이트에 포함된 실제 JAR를 직접 제공합니다.

assets/astra-main.png, astra-player.png, astra-settings.png는 Astra Client 0.7.0을 실제 Minecraft에서 실행해 게임 자체 스크린샷 기능으로 촬영한 원본입니다. 사이트 갤러리 버튼으로 화면을 전환합니다. 게임 테스트와 사이트 검증을 구분합니다.

Version-specific download metadata and checksums are in downloads/releases-0.15.0.json. Each target has a separate source copy under outputs/AstraClient-26.1, outputs/AsterClient (26.2) and outputs/AstraClient-26.3.