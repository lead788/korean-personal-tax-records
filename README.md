# korean-personal-tax-records — 개인 소득·신고 내역 조회 (Korean personal income and tax filing records)

[![npm](https://img.shields.io/npm/v/korean-personal-tax-records.svg)](https://www.npmjs.com/package/korean-personal-tax-records) [![license](https://img.shields.io/npm/l/korean-personal-tax-records.svg)](LICENSE)

**근로소득지급명세서, 금융소득, 신고내역과 신고서 PDF, 소득 통합 조회를 본인 승인으로 받아오는 Node.js 라이브러리.** Fetch Korean personal income statements, financial income and tax filing records.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records) · [개발가이드](https://apick.app/dev_guide/data_tax_bundle?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-personal-tax-records
```

```js
const { requestTaxBundle } = require('korean-personal-tax-records');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestTaxBundle({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestTaxBundle({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**국세 신고·납부 통합 조회 요청** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/req_tax_bundle/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/req_tax_bundle \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [국세 신고·납부 통합 조회 요청 개발가이드](https://apick.app/dev_guide/data_tax_bundle?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-personal-tax-records` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-personal-tax-records').requestTaxBundle({'name':'sample-name','birthDate':'sample-birthDate','phone':'sample-phone','authProvider':'sample-authProvider','telco':'sample-telco'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { requestTaxBundle } = require('korean-personal-tax-records');

const result = await requestTaxBundle({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestTaxBundle()` | 국세 신고·납부 통합 조회 요청 | 20P |
| `getTaxBundle()` | 국세 신고·납부 통합 결과 조회 | 개발가이드 참고 |
| `requestIncomeBundle()` | 소득 통합 조회 요청 | 20P |
| `getIncomeBundle()` | 소득 통합 결과 조회 | 개발가이드 참고 |
| `requestTaxReturnHistory()` | 국세 신고내역 조회 요청 | 20P |
| `getTaxReturnHistory()` | 국세 신고내역 결과 조회 | 개발가이드 참고 |
| `requestTaxReturnPdf()` | 국세 신고서 원본 PDF 조회 요청 | 20P |
| `getTaxReturnPdf()` | 국세 신고서 원본 PDF 결과 조회 | 개발가이드 참고 |
| `requestWageIncomeStatement()` | 근로소득지급명세서 조회 요청 | 20P |
| `getWageIncomeStatement()` | 근로소득지급명세서 결과 조회 | 개발가이드 참고 |
| `requestPersonalIncome()` | 금융소득(이자·배당) 조회 요청 | 20P |
| `getPersonalIncome()` | 금융소득(이자·배당) 결과 조회 | 개발가이드 참고 |
| `requestIncomeDataCheck()` | 소득자료 확인 조회 요청 | 20P |
| `getIncomeDataCheck()` | 소득자료 확인 결과 조회 | 개발가이드 참고 |
| `requestWithholdingSubmitHistory()` | 지급명세서 제출내역 조회 요청 | 20P |
| `getWithholdingSubmitHistory()` | 지급명세서 제출내역 결과 조회 | 개발가이드 참고 |
| `waitForTaxBundle(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForIncomeBundle(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForTaxReturnHistory(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForTaxReturnPdf(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForWageIncomeStatement(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForPersonalIncome(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForIncomeDataCheck(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForWithholdingSubmitHistory(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestTaxBundle(input, options?)` — 국세 신고·납부 통합 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getTaxBundle(input, options?)` — 국세 신고·납부 통합 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestIncomeBundle(input, options?)` — 소득 통합 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getIncomeBundle(input, options?)` — 소득 통합 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestTaxReturnHistory(input, options?)` — 국세 신고내역 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getTaxReturnHistory(input, options?)` — 국세 신고내역 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestTaxReturnPdf(input, options?)` — 국세 신고서 원본 PDF 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `docs` | string | 필수 | 받을 신고서 선택(최대 10건). 항목: year(연도 4자리)·taxType(세목명). 같은 연도·세목 신고가 여러 건이면 formName(신고서명)·reportDate(신고일)를 함께 주세요. 예: [{"year":"2023","taxType":"부가가치세"}] |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getTaxReturnPdf(input, options?)` — 국세 신고서 원본 PDF 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestWageIncomeStatement(input, options?)` — 근로소득지급명세서 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `year` | string | 선택 | 귀속연도 4자리. 없으면 전체 |
| `kind` | string | 선택 | 지급명세서 종류 코드(예: A0051). 없으면 전체 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getWageIncomeStatement(input, options?)` — 근로소득지급명세서 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestPersonalIncome(input, options?)` — 금융소득(이자·배당) 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getPersonalIncome(input, options?)` — 금융소득(이자·배당) 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestIncomeDataCheck(input, options?)` — 소득자료 확인 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getIncomeDataCheck(input, options?)` — 소득자료 확인 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestWithholdingSubmitHistory(input, options?)` — 지급명세서 제출내역 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `year` | string | 선택 | 귀속연도 4자리. 없으면 올해 |
| `kind` | string | 선택 | 지급명세서 종류 코드. 없으면 전체 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getWithholdingSubmitHistory(input, options?)` — 지급명세서 제출내역 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForTaxBundle`

```js
const { requestTaxBundle, waitForTaxBundle } = require('korean-personal-tax-records');
const accepted = await requestTaxBundle({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForTaxBundle(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForIncomeBundle`

```js
const { requestIncomeBundle, waitForIncomeBundle } = require('korean-personal-tax-records');
const accepted = await requestIncomeBundle({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForIncomeBundle(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForTaxReturnHistory`

```js
const { requestTaxReturnHistory, waitForTaxReturnHistory } = require('korean-personal-tax-records');
const accepted = await requestTaxReturnHistory({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForTaxReturnHistory(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForTaxReturnPdf`

```js
const { requestTaxReturnPdf, waitForTaxReturnPdf } = require('korean-personal-tax-records');
const accepted = await requestTaxReturnPdf({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', docs: 'sample-docs', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForTaxReturnPdf(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForWageIncomeStatement`

```js
const { requestWageIncomeStatement, waitForWageIncomeStatement } = require('korean-personal-tax-records');
const accepted = await requestWageIncomeStatement({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForWageIncomeStatement(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForPersonalIncome`

```js
const { requestPersonalIncome, waitForPersonalIncome } = require('korean-personal-tax-records');
const accepted = await requestPersonalIncome({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForPersonalIncome(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForIncomeDataCheck`

```js
const { requestIncomeDataCheck, waitForIncomeDataCheck } = require('korean-personal-tax-records');
const accepted = await requestIncomeDataCheck({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForIncomeDataCheck(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForWithholdingSubmitHistory`

```js
const { requestWithholdingSubmitHistory, waitForWithholdingSubmitHistory } = require('korean-personal-tax-records');
const accepted = await requestWithholdingSubmitHistory({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForWithholdingSubmitHistory(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**본인 명의가 아니어도 되나요?**

아니요. 조회 대상 본인이 본인 명의 휴대폰으로 승인해야 결과를 받을 수 있습니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-income-cert | [npm](https://www.npmjs.com/package/korean-income-cert) | [GitHub](https://github.com/lead788/korean-income-cert) |
| korean-tax-clearance-cert | [npm](https://www.npmjs.com/package/korean-tax-clearance-cert) | [GitHub](https://github.com/lead788/korean-tax-clearance-cert) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_tax_bundle?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-personal-tax-records)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
