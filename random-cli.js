#!/usr/bin/env node
const crypto = require("crypto");

const CHARSETS = {
  number: "0123456789",
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  letter: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",
  mix: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",
  symbol: "!@#$%^&*_-+=?",
};

CHARSETS.all = CHARSETS.mix + CHARSETS.symbol;

const DEFAULT_LENGTH = 16;
const DEFAULT_TYPE = "all";
const MAX_LENGTH = 10000;

const [, , firstArg, secondArg, thirdArg] = process.argv;

function printHelp() {
  console.log(`
사용법:
- rand                         : 16자리 all 랜덤 문자열 생성
- rand [길이]                  : 입력한 길이의 all 랜덤 문자열 생성
- rand [길이] [타입]           : 입력한 길이와 타입으로 랜덤 문자열 생성
- rand [길이] [타입] [개수]    : 여러 개의 랜덤 문자열 생성
- rand -help                   : 도움말

타입:
- number  : 숫자
- lower   : 소문자
- upper   : 대문자
- letter  : 대문자 + 소문자
- mix     : 숫자 + 대문자 + 소문자
- symbol  : 특수문자
- all     : 숫자 + 대문자 + 소문자 + 특수문자

예시:
- rand
- rand 16
- rand 16 number
- rand 32 all
- rand 20 mix 5
  `);
}

function parsePositiveInt(value, label) {
  const parsed = Number(value);

  if (!Number.isInteger(parsed)) {
    throw new Error(`${label}는 정수로 입력해주세요.`);
  }

  if (parsed < 1) {
    throw new Error(`${label}는 1 이상이어야 합니다.`);
  }

  return parsed;
}

function createRandomString(length, type) {
  const charset = CHARSETS[type];
  let result = "";

  for (let i = 0; i < length; i += 1) {
    const index = crypto.randomInt(0, charset.length);
    result += charset[index];
  }

  return result;
}

if (firstArg === "-help" || firstArg === "--help") {
  printHelp();
  process.exit(0);
}

try {
  const length = firstArg ? parsePositiveInt(firstArg, "길이") : DEFAULT_LENGTH;
  const type = secondArg || DEFAULT_TYPE;
  const count = thirdArg ? parsePositiveInt(thirdArg, "개수") : 1;

  if (length > MAX_LENGTH) {
    throw new Error(`길이는 ${MAX_LENGTH} 이하로 입력해주세요.`);
  }

  if (!CHARSETS[type]) {
    throw new Error(
      `지원하지 않는 타입입니다. 사용 가능 타입: ${Object.keys(CHARSETS).join(", ")}`,
    );
  }

  if (count === 1) {
    console.log(createRandomString(length, type));
  } else {
    for (let i = 1; i <= count; i += 1) {
      console.log(`${i}. ${createRandomString(length, type)}`);
    }
  }
} catch (error) {
  console.log(error.message);
  console.log("사용법은 rand -help 로 확인하세요.");
}
