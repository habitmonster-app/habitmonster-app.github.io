# 별뭉치 스튜디오 '우리 다른 앱' 목록 (모든 앱 공통)

모든 앱의 설정 화면에 "우리 다른 앱" 상자를 넣을 때 **이 파일 하나**를 같이 읽어요.
새 앱이 나오면 `apps.json`에 한 칸, `icons/`에 아이콘 한 장만 더하면 모든 앱에 빌드 없이 떠요.

- 목록: https://habitmonster-app.github.io/apps/apps.json
- 아이콘: https://habitmonster-app.github.io/apps/icons/<key>.png (256×256)

## 각 앱이 지킬 규칙
1. **자기 자신은 뺀다**: 자기 `key`(예: `habit-monster`)와 같은 칸은 보여 주지 않는다.
2. **그 폰 스토어에 있는 앱만**: 아이폰은 `ios`가 있는 칸만, 안드로이드는 `android`가 있는 칸만. (`null`이면 그 스토어에 아직 없음)
3. **순서**는 `order` 작은 것부터.
4. **글 언어**: `name[언어]` → 없으면 `en` → 없으면 `ko`. `tag`도 같음. 언어 코드는 ko, en, ja, zh-TW, es, pt, de, fr, it, id, th, vi, tr, ru, pl, nl.
5. **NEW 표시**: 오늘 날짜가 `new_until`(YYYY-MM-DD) 이하이면 이름 옆에 작은 NEW.
6. **누르면 스토어로**: `store.ios` / `store.android`의 `{ios}`·`{android}`를 바꿔 넣은 주소를 연다.
   - Capacitor 앱: `window.open(url, '_system')` (안 되면 `location.href = url`). 안드로이드는 `market://details?id=<패키지>`를 먼저 열고 실패하면 https 주소.
   - Flutter·네이티브: url_launcher 등 외부 앱으로 열기(앱 안 웹뷰로 열지 말 것).
7. **인터넷이 없을 때**: 앱 안에 이 파일의 사본을 넣어 두고 그것을 쓴다. 받아 온 목록은 하루 동안 저장해 두고 다시 받지 않는다.
8. **보상 금지**: "설치하면 보상"은 구글·애플 정책 위반이라 넣지 않는다. 광고 표시도 아님(그냥 우리 앱 소개).
9. 개인정보: 정적 파일을 받아 오기만 하고 아무것도 보내지 않는다(추적 없음).

## 화면 모양 (다이스 서바이버에서 정한 것)
설정 화면 아래쪽(문의 줄 근처)에 상자 하나:
- 제목 "🎮 우리 다른 앱" (영어 "🎮 More from our studio")
- 한 줄 설명 "○○를 만든 별뭉치 스튜디오의 앱이에요. 누르면 스토어로 가요."
- 아이콘(둥근 모서리) + 이름을 가로로 늘어놓고, 누르면 바로 스토어.
- 앱 분위기(색·글꼴)는 각 앱 설정 화면에 맞춘다.

## 새 앱을 더할 때
`apps.json`의 `apps`에 칸을 하나 더하고(`key`, `order`, `ios`, `android`, `name`, `tag`, `icon`, `new_until`),
`icons/<key>.png`(256×256)를 올린다. 다른 앱은 고칠 것 없음.
