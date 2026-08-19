'use strict';

// Keyword set mirrors keyword.control.Cangjie in the official Cangjie
// TextMate grammar (ide-innovation-lab.cangjie), so the preview and the
// editor agree on what counts as a keyword.
const TYPES = [
	'Int8', 'Int16', 'Int32', 'Int64', 'IntNative',
	'UInt8', 'UInt16', 'UInt32', 'UInt64', 'UIntNative',
	'Float16', 'Float32', 'Float64',
	'Rune', 'Bool', 'Unit', 'Nothing', 'This', 'VArray',
	'String', 'Option'
];

const LITERALS = ['true', 'false'];

const KEYWORDS = [
	'abstract', 'adjoint', 'adjointOf', 'as', 'break', 'case', 'catch',
	'class', 'common', 'const', 'continue', 'differentiable', 'do', 'else',
	'enum', 'except', 'extend', 'external', 'finally', 'for', 'foreign',
	'func', 'grad', 'if', 'import', 'in', 'include', 'init', 'inout',
	'interface', 'internal', 'is', 'let', 'macro', 'main', 'match', 'mut',
	'open', 'operator', 'override', 'package', 'primal', 'private', 'prop',
	'protected', 'public', 'quote', 'redef', 'return', 'sealed', 'spawn',
	'specific', 'stage', 'static', 'struct', 'super', 'synchronized', 'this',
	'throw', 'try', 'type', 'unsafe', 'valWithGrad', 'var', 'vjp', 'when',
	'where', 'while'
];

/**
 * highlight.js language definition for Cangjie.
 * @param {import('highlight.js').HLJSApi} hljs
 * @returns {import('highlight.js').Language}
 */
module.exports = function cangjie(hljs) {
	const KEYWORD_CONFIG = {
		keyword: KEYWORDS,
		type: TYPES,
		literal: LITERALS
	};

	const SUBST = {
		className: 'subst',
		begin: /\$\{/,
		end: /\}/,
		keywords: KEYWORD_CONFIG
	};

	const ESCAPE = {
		className: 'subst',
		begin: /\\[\s\S]/,
		relevance: 0
	};

	const STRING = {
		className: 'string',
		variants: [
			{ begin: /"""/, end: /"""/, contains: [ESCAPE, SUBST] },
			{ begin: /"/, end: /"/, illegal: /\n/, contains: [ESCAPE, SUBST] },
			// Rune literal: r'a', and byte string: b"..."
			{ begin: /r'/, end: /'/, contains: [ESCAPE] },
			{ begin: /b"/, end: /"/, illegal: /\n/, contains: [ESCAPE] },
			{ begin: /'/, end: /'/, illegal: /\n/, contains: [ESCAPE] }
		]
	};

	const NUMBER = {
		className: 'number',
		variants: [
			{ begin: /\b0[bB][01]+(?:_[01]+)*\b/ },
			{ begin: /\b0[oO][0-7]+(?:_[0-7]+)*\b/ },
			{ begin: /\b0[xX][\da-fA-F]+(?:_[\da-fA-F]+)*(?:\.[\da-fA-F]+)?(?:[pP][+-]?\d+)?\b/ },
			{ begin: /\b\d+(?:_\d+)*\.\d+(?:_\d+)*(?:[eE][+-]?\d+)?\b/ },
			{ begin: /\b\d+(?:_\d+)*(?:[eE][+-]?\d+)?\b/ }
		],
		relevance: 0
	};

	// Macro / annotation invocations such as @Deprecated or @When[...]
	const ANNOTATION = {
		className: 'meta',
		begin: /@!?[A-Za-z_][A-Za-z0-9_]*/,
		relevance: 0
	};

	const FUNCTION_TITLE = {
		beginKeywords: 'func',
		end: /(?=[({<]|$)/,
		excludeEnd: true,
		contains: [hljs.inherit(hljs.TITLE_MODE, { className: 'title.function' })]
	};

	const CLASS_TITLE = {
		beginKeywords: 'class interface struct enum extend',
		end: /(?=[<({:]|$)/,
		excludeEnd: true,
		contains: [hljs.inherit(hljs.TITLE_MODE, { className: 'title.class' })]
	};

	return {
		name: 'Cangjie',
		aliases: ['cj'],
		keywords: KEYWORD_CONFIG,
		contains: [
			hljs.C_LINE_COMMENT_MODE,
			hljs.C_BLOCK_COMMENT_MODE,
			STRING,
			NUMBER,
			ANNOTATION,
			FUNCTION_TITLE,
			CLASS_TITLE
		]
	};
};
