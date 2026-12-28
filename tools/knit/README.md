# 몽실 뜨개방 (/knit/)
- 앱은 `knit/index.html` 한 파일이에요. 도안은 `SEEDS`, 업데이트 소식은 `NEWS` / `NEWS_HIST`에 있어요.
- 털실 그림은 `python3 tools/knit/yarn.py`로 다시 만들어요. 그림이나 글꼴을 바꾸면 `knit/sw.js`의 `C` 번호를 올려요.
- 동기화: `families/knit_{uid}/shared/state`(도안·실), `dp_{사진}`(사진). 우준앱 가족 공간과 섞이지 않아요.
- 안드로이드 앱: `android-knit/`을 고치면 GitHub Actions가 `knit.apk`를 만들어요.
- 글꼴: Gowun Dodum (SIL Open Font License 1.1)
- 올리기 전에 `tools/knit/ver.sh`를 실행해요. 그래야 열려 있는 앱에 '새 버전' 알림이 떠요.
