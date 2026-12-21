#!/bin/sh
# 올리기 전 점검: 버전 올리고 → 문법 → 자동 테스트
cd "$(dirname "$0")" && python3 bump.py && cd ../.. && python3 tools/village/test.py
