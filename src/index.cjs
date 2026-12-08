'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestTaxBundle: { path: "/rest/req_tax_bundle", method: "POST" },
	getTaxBundle: { path: "/rest/get_tax_bundle", method: "POST" },
	requestIncomeBundle: { path: "/rest/req_income_bundle", method: "POST" },
	getIncomeBundle: { path: "/rest/get_income_bundle", method: "POST" },
	requestTaxReturnHistory: { path: "/rest/req_tax_return_history", method: "POST" },
	getTaxReturnHistory: { path: "/rest/get_tax_return_history", method: "POST" },
	requestTaxReturnPdf: { path: "/rest/req_tax_return_pdf", method: "POST" },
	getTaxReturnPdf: { path: "/rest/get_tax_return_pdf", method: "POST" },
	requestWageIncomeStatement: { path: "/rest/req_wage_income_statement", method: "POST" },
	getWageIncomeStatement: { path: "/rest/get_wage_income_statement", method: "POST" },
	requestPersonalIncome: { path: "/rest/req_personal_income", method: "POST" },
	getPersonalIncome: { path: "/rest/get_personal_income", method: "POST" },
	requestIncomeDataCheck: { path: "/rest/req_income_data_check", method: "POST" },
	getIncomeDataCheck: { path: "/rest/get_income_data_check", method: "POST" },
	requestWithholdingSubmitHistory: { path: "/rest/req_withholding_submit_history", method: "POST" },
	getWithholdingSubmitHistory: { path: "/rest/get_withholding_submit_history", method: "POST" },
};

/** 국세 신고·납부 통합 조회 요청 */
function requestTaxBundle(input, options) {
	return request(OPS.requestTaxBundle, input, options);
}

/** 국세 신고·납부 통합 결과 조회 */
function getTaxBundle(input, options) {
	return request(OPS.getTaxBundle, input, options);
}

/** 소득 통합 조회 요청 */
function requestIncomeBundle(input, options) {
	return request(OPS.requestIncomeBundle, input, options);
}

/** 소득 통합 결과 조회 */
function getIncomeBundle(input, options) {
	return request(OPS.getIncomeBundle, input, options);
}

/** 국세 신고내역 조회 요청 */
function requestTaxReturnHistory(input, options) {
	return request(OPS.requestTaxReturnHistory, input, options);
}

/** 국세 신고내역 결과 조회 */
function getTaxReturnHistory(input, options) {
	return request(OPS.getTaxReturnHistory, input, options);
}

/** 국세 신고서 원본 PDF 조회 요청 */
function requestTaxReturnPdf(input, options) {
	return request(OPS.requestTaxReturnPdf, input, options);
}

/** 국세 신고서 원본 PDF 결과 조회 */
function getTaxReturnPdf(input, options) {
	return request(OPS.getTaxReturnPdf, input, options);
}

/** 근로소득지급명세서 조회 요청 */
function requestWageIncomeStatement(input, options) {
	return request(OPS.requestWageIncomeStatement, input, options);
}

/** 근로소득지급명세서 결과 조회 */
function getWageIncomeStatement(input, options) {
	return request(OPS.getWageIncomeStatement, input, options);
}

/** 금융소득(이자·배당) 조회 요청 */
function requestPersonalIncome(input, options) {
	return request(OPS.requestPersonalIncome, input, options);
}

/** 금융소득(이자·배당) 결과 조회 */
function getPersonalIncome(input, options) {
	return request(OPS.getPersonalIncome, input, options);
}

/** 소득자료 확인 조회 요청 */
function requestIncomeDataCheck(input, options) {
	return request(OPS.requestIncomeDataCheck, input, options);
}

/** 소득자료 확인 결과 조회 */
function getIncomeDataCheck(input, options) {
	return request(OPS.getIncomeDataCheck, input, options);
}

/** 지급명세서 제출내역 조회 요청 */
function requestWithholdingSubmitHistory(input, options) {
	return request(OPS.requestWithholdingSubmitHistory, input, options);
}

/** 지급명세서 제출내역 결과 조회 */
function getWithholdingSubmitHistory(input, options) {
	return request(OPS.getWithholdingSubmitHistory, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForTaxBundle(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getTaxBundle({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForIncomeBundle(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getIncomeBundle({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForTaxReturnHistory(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getTaxReturnHistory({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForTaxReturnPdf(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getTaxReturnPdf({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForWageIncomeStatement(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getWageIncomeStatement({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPersonalIncome(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPersonalIncome({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForIncomeDataCheck(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getIncomeDataCheck({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForWithholdingSubmitHistory(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getWithholdingSubmitHistory({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestTaxBundle: bind(requestTaxBundle),
		getTaxBundle: bind(getTaxBundle),
		requestIncomeBundle: bind(requestIncomeBundle),
		getIncomeBundle: bind(getIncomeBundle),
		requestTaxReturnHistory: bind(requestTaxReturnHistory),
		getTaxReturnHistory: bind(getTaxReturnHistory),
		requestTaxReturnPdf: bind(requestTaxReturnPdf),
		getTaxReturnPdf: bind(getTaxReturnPdf),
		requestWageIncomeStatement: bind(requestWageIncomeStatement),
		getWageIncomeStatement: bind(getWageIncomeStatement),
		requestPersonalIncome: bind(requestPersonalIncome),
		getPersonalIncome: bind(getPersonalIncome),
		requestIncomeDataCheck: bind(requestIncomeDataCheck),
		getIncomeDataCheck: bind(getIncomeDataCheck),
		requestWithholdingSubmitHistory: bind(requestWithholdingSubmitHistory),
		getWithholdingSubmitHistory: bind(getWithholdingSubmitHistory),
		waitForTaxBundle: function (id, options) { return waitForTaxBundle(id, Object.assign({}, base, options)); },
		waitForIncomeBundle: function (id, options) { return waitForIncomeBundle(id, Object.assign({}, base, options)); },
		waitForTaxReturnHistory: function (id, options) { return waitForTaxReturnHistory(id, Object.assign({}, base, options)); },
		waitForTaxReturnPdf: function (id, options) { return waitForTaxReturnPdf(id, Object.assign({}, base, options)); },
		waitForWageIncomeStatement: function (id, options) { return waitForWageIncomeStatement(id, Object.assign({}, base, options)); },
		waitForPersonalIncome: function (id, options) { return waitForPersonalIncome(id, Object.assign({}, base, options)); },
		waitForIncomeDataCheck: function (id, options) { return waitForIncomeDataCheck(id, Object.assign({}, base, options)); },
		waitForWithholdingSubmitHistory: function (id, options) { return waitForWithholdingSubmitHistory(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestTaxBundle;
module.exports.default = requestTaxBundle;
Object.assign(module.exports, { requestTaxBundle, getTaxBundle, requestIncomeBundle, getIncomeBundle, requestTaxReturnHistory, getTaxReturnHistory, requestTaxReturnPdf, getTaxReturnPdf, requestWageIncomeStatement, getWageIncomeStatement, requestPersonalIncome, getPersonalIncome, requestIncomeDataCheck, getIncomeDataCheck, requestWithholdingSubmitHistory, getWithholdingSubmitHistory, waitForTaxBundle, waitForIncomeBundle, waitForTaxReturnHistory, waitForTaxReturnPdf, waitForWageIncomeStatement, waitForPersonalIncome, waitForIncomeDataCheck, waitForWithholdingSubmitHistory, createClient, ApickError });
