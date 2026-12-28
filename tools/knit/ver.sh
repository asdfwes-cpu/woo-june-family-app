#!/bin/sh
# 올리기 직전에 실행: 앱이 새 버전을 알아보도록 번호를 지금 시각으로 바꾼다
sed -i "s/^const VER='[^']*';/const VER='$(date -u +%Y%m%d%H%M%S)';/" "$(dirname "$0")/../../knit/index.html"
