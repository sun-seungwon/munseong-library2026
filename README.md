# 문성중학교 도서실 웹사이트

GitHub Pages로 배포할 수 있는 정적 웹사이트입니다.

## 1. 다운로드 파일 넣기

`downloads` 폴더에 아래 이름 그대로 파일을 넣어 주세요.

| 작품 | 한글 파일 | PDF 파일 |
|---|---|---|
| 수난이대 | `수난이대.hwp` | `수난이대.pdf` |
| 동백꽃 | `동백꽃.hwp` | `동백꽃.pdf` |
| 돌다리 | `돌다리.hwp` | `돌다리.pdf` |

현재 압축 파일에는 웹사이트 코드만 들어 있습니다. 실제 HWP/PDF 원문 파일은 포함되어 있지 않습니다. 적법하게 이용할 수 있는 파일을 직접 추가해 주세요.

## 2. GitHub에 올리기

1. GitHub에 로그인하고 새 저장소(repository)를 만듭니다.
2. 저장소 이름은 예를 들어 `munseong-library`로 정합니다.
3. 압축을 푼 폴더 안의 `index.html`, `style.css`, `script.js`, `downloads` 폴더를 저장소 최상위(root)에 업로드합니다.
4. `downloads` 폴더에 위 표의 HWP/PDF 파일을 추가하고 커밋합니다.

## 3. GitHub Pages 켜기

1. 저장소의 **Settings → Pages**로 이동합니다.
2. **Build and deployment**에서 Source를 **Deploy from a branch**로 선택합니다.
3. Branch는 **main**, 폴더는 **/(root)** 를 선택하고 Save를 누릅니다.
4. 잠시 기다리면 Pages 화면에 공개 주소가 표시됩니다.

파일을 추가하거나 수정한 뒤 GitHub에 커밋하면 사이트에도 반영됩니다.
