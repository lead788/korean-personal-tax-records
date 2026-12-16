export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestTaxBundleInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 국세 신고·납부 통합 조회 요청 */
export function requestTaxBundle(input: RequestTaxBundleInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetTaxBundleInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 국세 신고·납부 통합 결과 조회 */
export function getTaxBundle(input: GetTaxBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestIncomeBundleInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 소득 통합 조회 요청 */
export function requestIncomeBundle(input: RequestIncomeBundleInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetIncomeBundleInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 소득 통합 결과 조회 */
export function getIncomeBundle(input: GetIncomeBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestTaxReturnHistoryInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 국세 신고내역 조회 요청 */
export function requestTaxReturnHistory(input: RequestTaxReturnHistoryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetTaxReturnHistoryInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 국세 신고내역 결과 조회 */
export function getTaxReturnHistory(input: GetTaxReturnHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestTaxReturnPdfInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 받을 신고서 선택(최대 10건). 항목: year(연도 4자리)·taxType(세목명). 같은 연도·세목 신고가 여러 건이면 formName(신고서명)·reportDate(신고일)를 함께 주세요. 예: [{"year":"2023","taxType":"부가가치세"}] */
	docs: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 국세 신고서 원본 PDF 조회 요청 */
export function requestTaxReturnPdf(input: RequestTaxReturnPdfInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetTaxReturnPdfInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 국세 신고서 원본 PDF 결과 조회 */
export function getTaxReturnPdf(input: GetTaxReturnPdfInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestWageIncomeStatementInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 귀속연도 4자리. 없으면 전체 */
	year?: string;
	/** 지급명세서 종류 코드(예: A0051). 없으면 전체 */
	kind?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 근로소득지급명세서 조회 요청 */
export function requestWageIncomeStatement(input: RequestWageIncomeStatementInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetWageIncomeStatementInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 근로소득지급명세서 결과 조회 */
export function getWageIncomeStatement(input: GetWageIncomeStatementInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPersonalIncomeInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 금융소득(이자·배당) 조회 요청 */
export function requestPersonalIncome(input: RequestPersonalIncomeInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPersonalIncomeInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 금융소득(이자·배당) 결과 조회 */
export function getPersonalIncome(input: GetPersonalIncomeInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestIncomeDataCheckInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 소득자료 확인 조회 요청 */
export function requestIncomeDataCheck(input: RequestIncomeDataCheckInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetIncomeDataCheckInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 소득자료 확인 결과 조회 */
export function getIncomeDataCheck(input: GetIncomeDataCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestWithholdingSubmitHistoryInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 귀속연도 4자리. 없으면 올해 */
	year?: string;
	/** 지급명세서 종류 코드. 없으면 전체 */
	kind?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 지급명세서 제출내역 조회 요청 */
export function requestWithholdingSubmitHistory(input: RequestWithholdingSubmitHistoryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetWithholdingSubmitHistoryInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 지급명세서 제출내역 결과 조회 */
export function getWithholdingSubmitHistory(input: GetWithholdingSubmitHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForTaxBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForIncomeBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForTaxReturnHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForTaxReturnPdf(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForWageIncomeStatement(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPersonalIncome(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForIncomeDataCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForWithholdingSubmitHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestTaxBundle(input: RequestTaxBundleInput, options?: ApickOptions): Promise<ApickResponse>;
	getTaxBundle(input: GetTaxBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestIncomeBundle(input: RequestIncomeBundleInput, options?: ApickOptions): Promise<ApickResponse>;
	getIncomeBundle(input: GetIncomeBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestTaxReturnHistory(input: RequestTaxReturnHistoryInput, options?: ApickOptions): Promise<ApickResponse>;
	getTaxReturnHistory(input: GetTaxReturnHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestTaxReturnPdf(input: RequestTaxReturnPdfInput, options?: ApickOptions): Promise<ApickResponse>;
	getTaxReturnPdf(input: GetTaxReturnPdfInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestWageIncomeStatement(input: RequestWageIncomeStatementInput, options?: ApickOptions): Promise<ApickResponse>;
	getWageIncomeStatement(input: GetWageIncomeStatementInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPersonalIncome(input: RequestPersonalIncomeInput, options?: ApickOptions): Promise<ApickResponse>;
	getPersonalIncome(input: GetPersonalIncomeInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestIncomeDataCheck(input: RequestIncomeDataCheckInput, options?: ApickOptions): Promise<ApickResponse>;
	getIncomeDataCheck(input: GetIncomeDataCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestWithholdingSubmitHistory(input: RequestWithholdingSubmitHistoryInput, options?: ApickOptions): Promise<ApickResponse>;
	getWithholdingSubmitHistory(input: GetWithholdingSubmitHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForTaxBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForIncomeBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForTaxReturnHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForTaxReturnPdf(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForWageIncomeStatement(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPersonalIncome(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForIncomeDataCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForWithholdingSubmitHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestTaxBundle;
export default main;
