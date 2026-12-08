'use strict';

const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const lib = require('../src/index.cjs');

function serve(handler) {
	return new Promise(function (resolve) {
		const seen = [];
		const server = http.createServer(function (req, res) {
			let body = "";
			req.on("data", function (c) { body += c; });
			req.on("end", function () { seen.push({ method: req.method, url: req.url, auth: req.headers.authorization, body: body ? JSON.parse(body) : null }); handler(req, res, seen.length); });
		});
		server.listen(0, "127.0.0.1", function () { resolve({ server: server, seen: seen, base: "http://127.0.0.1:" + server.address().port }); });
	});
}
function ok(res) { res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { success: 1 }, api: { success: true, cost: 1 } })); }

test("requestTaxBundle 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestTaxBundle({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_tax_bundle");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"});
	} finally { s.server.close(); }
});

test("getTaxBundle 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getTaxBundle({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_tax_bundle");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestIncomeBundle 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestIncomeBundle({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_income_bundle");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"});
	} finally { s.server.close(); }
});

test("getIncomeBundle 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getIncomeBundle({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_income_bundle");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestTaxReturnHistory 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestTaxReturnHistory({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_tax_return_history");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"});
	} finally { s.server.close(); }
});

test("getTaxReturnHistory 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getTaxReturnHistory({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_tax_return_history");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestTaxReturnPdf 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestTaxReturnPdf({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","docs":"sample-docs"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_tax_return_pdf");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","docs":"sample-docs"});
	} finally { s.server.close(); }
});

test("getTaxReturnPdf 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getTaxReturnPdf({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_tax_return_pdf");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestWageIncomeStatement 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestWageIncomeStatement({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_wage_income_statement");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"});
	} finally { s.server.close(); }
});

test("getWageIncomeStatement 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getWageIncomeStatement({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_wage_income_statement");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestPersonalIncome 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestPersonalIncome({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_personal_income");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"});
	} finally { s.server.close(); }
});

test("getPersonalIncome 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getPersonalIncome({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_personal_income");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestIncomeDataCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestIncomeDataCheck({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_income_data_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"});
	} finally { s.server.close(); }
});

test("getIncomeDataCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getIncomeDataCheck({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_income_data_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestWithholdingSubmitHistory 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestWithholdingSubmitHistory({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_withholding_submit_history");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"});
	} finally { s.server.close(); }
});

test("getWithholdingSubmitHistory 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getWithholdingSubmitHistory({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_withholding_submit_history");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("test 옵션은 /test 경로를 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		await lib.requestTaxBundle({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base, test: true });
		assert.ok(s.seen[0].url.endsWith("/test"));
	} finally { s.server.close(); }
});

test("오류 응답은 ApickError 로 던진다", async function () {
	const s = await serve(function (req, res) { res.statusCode = 400; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { success: 0, error: "입력 오류", error_code: "BAD_INPUT" }, api: { success: true, cost: 0 } })); });
	try {
		await assert.rejects(lib.requestTaxBundle({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { apiKey: "KEY", baseUrl: s.base }), function (e) { return e instanceof lib.ApickError && e.code === "BAD_INPUT" && e.status === 400; });
	} finally { s.server.close(); }
});

test("인증키가 없으면 호출 전에 실패한다", async function () {
	const saved = process.env.APICK_API_KEY; delete process.env.APICK_API_KEY;
	try {
		await assert.rejects(lib.requestTaxBundle({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider"}, { baseUrl: "http://127.0.0.1:1" }), function (e) { return e.code === "API_KEY_MISSING"; });
	} finally { if (saved) process.env.APICK_API_KEY = saved; }
});

test("waitForTaxBundle 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForTaxBundle("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForIncomeBundle 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForIncomeBundle("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForTaxReturnHistory 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForTaxReturnHistory("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForTaxReturnPdf 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForTaxReturnPdf("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForWageIncomeStatement 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForWageIncomeStatement("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForPersonalIncome 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForPersonalIncome("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForIncomeDataCheck 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForIncomeDataCheck("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForWithholdingSubmitHistory 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForWithholdingSubmitHistory("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});
