# random-cli

숫자, 문자, 특수문자를 조합해 원하는 길이의 랜덤 문자열을 생성하는 CLI 도구입니다.

API 키, 임시 비밀번호, 테스트용 토큰처럼 빠르게 랜덤 값이 필요할 때 사용할 수 있습니다.

---

## 설치

```bash
npm install
chmod +x random-cli.js
npm link
```

> `npm link` 이후 어디서든 `rand` 명령어로 사용할 수 있습니다.

---

## 사용법

```bash
rand [길이] [타입] [개수]
```

---

## 기능

### 기본 랜덤 문자열 생성

```bash
rand
```

```bash
# 16자리 all 타입 랜덤 문자열 생성
```

---

### 길이 지정

타입을 생략하면 자동으로 `all` 타입으로 생성됩니다.

```bash
rand 16
```

```bash
# 숫자 + 대문자 + 소문자 + 특수문자 조합 16자리 생성
```

---

### 타입 지정

```bash
rand 16 number
rand 16 lower
rand 16 upper
rand 16 letter
rand 16 mix
rand 16 symbol
rand 16 all
```

| 타입     | 설명                              |
| -------- | --------------------------------- |
| `number` | 숫자                              |
| `lower`  | 소문자                            |
| `upper`  | 대문자                            |
| `letter` | 대문자 + 소문자                   |
| `mix`    | 숫자 + 대문자 + 소문자            |
| `symbol` | 특수문자                          |
| `all`    | 숫자 + 대문자 + 소문자 + 특수문자 |

---

### 여러 개 생성

```bash
rand 20 mix 5
```

```bash
# 1. aF82kLpQ19zM0xYB...
# 2. ...
```

---

### 도움말

```bash
rand -help
```

---

## 기본값

| 항목 | 기본값 |
| ---- | ------ |
| 길이 | `16`   |
| 타입 | `all`  |
| 개수 | `1`    |

---

## 랜덤 생성 방식

랜덤 문자열은 Node.js의 `crypto.randomInt`를 사용해 생성합니다.

API 키나 토큰처럼 예측되면 안 되는 값에는 사용자가 직접 seed를 넣는 방식보다 OS의 안전한 난수원을 사용하는 방식이 더 적합합니다.

---

## 전역 등록 해제

```bash
npm unlink -g random-cli
```
