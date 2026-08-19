'use strict';

const hljs = require('highlight.js/lib/core');
const cangjie = require('./cangjie');

hljs.registerLanguage('cangjie', cangjie);

const FENCE_LANGUAGE = /^(cangjie|cj)$/i;

/**
 * The Markdown preview builds its markdown-it instance with a `highlight`
 * option backed by its own bundled highlight.js, which has no Cangjie
 * language and therefore falls back to escaped plain text. Plugins run after
 * that instance exists, so we wrap the option and handle Cangjie fences with
 * our own highlight.js instance, delegating everything else untouched.
 */
function extendMarkdownIt(md) {
	const original = md.options.highlight;

	md.options.highlight = (code, lang, attrs) => {
		if (typeof lang === 'string' && FENCE_LANGUAGE.test(lang.trim())) {
			try {
				return hljs.highlight(code, { language: 'cangjie', ignoreIllegals: true }).value;
			} catch {
				// fall through to the preview's own handling
			}
		}
		return original ? original(code, lang, attrs) : md.utils.escapeHtml(code);
	};

	return md;
}

function activate() {
	return { extendMarkdownIt };
}

function deactivate() { }

module.exports = { activate, deactivate };
