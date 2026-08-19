'use strict';

const assert = require('node:assert');
const hljs = require('highlight.js/lib/core');
const cangjie = require('../src/cangjie');
const { activate } = require('../src/extension');

hljs.registerLanguage('cangjie', cangjie);

const SAMPLE = [
	'// a comment',
	'package demo',
	'public class Greeter <: Base {',
	'    let name: String = "world"',
	'    var count: Int64 = 0x1F_2A',
	'    func greet(times: Int64): Unit {',
	'        println("hello ${name}")',
	'    }',
	'}'
].join('\n');

const html = hljs.highlight(SAMPLE, { language: 'cangjie', ignoreIllegals: true }).value;

const expectations = [
	['comment', 'hljs-comment'],
	['keyword', 'hljs-keyword'],
	['string', 'hljs-string'],
	['number', 'hljs-number'],
	['type', 'hljs-type']
];

let failures = 0;
for (const [label, cls] of expectations) {
	if (html.includes(cls)) {
		console.log(`ok   ${label} -> .${cls}`);
	} else {
		console.error(`FAIL ${label} -> .${cls} not emitted`);
		failures++;
	}
}

// The wrapper must intercept cangjie/cj and pass anything else through.
const md = {
	options: { highlight: (code, lang) => `ORIGINAL(${lang})` },
	utils: { escapeHtml: (s) => s }
};
activate().extendMarkdownIt(md);

const cases = [
	['cangjie', true],
	['cj', true],
	['CangJie', true],
	['rust', false],
	['', false],
	[undefined, false]
];

for (const [lang, shouldIntercept] of cases) {
	const out = md.options.highlight('let x = 42', lang);
	const intercepted = !out.startsWith('ORIGINAL(');
	if (intercepted === shouldIntercept) {
		console.log(`ok   fence "${lang}" intercepted=${intercepted}`);
	} else {
		console.error(`FAIL fence "${lang}" expected intercepted=${shouldIntercept}, got ${intercepted}`);
		failures++;
	}
}

// A keyword sample must actually be colored, not just escaped.
const kw = md.options.highlight('let x = 42', 'cangjie');
assert.ok(kw.includes('hljs-keyword'), 'expected let to be a keyword');
console.log('ok   intercepted output is highlighted');

if (failures > 0) {
	console.error(`\n${failures} check(s) failed`);
	process.exit(1);
}
console.log('\nAll checks passed.');
