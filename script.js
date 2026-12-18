// 파일 링크는 downloads 폴더에 같은 이름의 파일을 넣으면 자동으로 연결됩니다.
document.querySelectorAll('.download-button').forEach((link) => {
  link.addEventListener('click', (event) => {
    // 파일이 아직 업로드되지 않은 경우 브라우저의 기본 다운로드 안내를 표시합니다.
    // 실제 배포 전 downloads 폴더에 HWP/PDF 파일을 추가해 주세요.
  });
});
