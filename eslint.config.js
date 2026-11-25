'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	resources: [ 'resources/**' ],
	qunit: [ 'tests/qunit/**' ],
	selenium: [ 'tests/selenium/**' ]
};

module.exports = defineConfig( [
	globalIgnores( [
		// Upstream code
		'resources/vendor/',

		// Build
		'vendor/',
		'docs/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// Gruntfile.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.resources,
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		rules: {
			'no-jquery/no-global-selector': 'off',
			'no-jquery/no-done-fail': 'warn',
			'no-jquery/no-jquery-ui': 'warn'
		}
	},

	// Tests
	{
		files: rootDirs.qunit,
		extends: [ wikimedia( 'mediawiki/qunit' ) ],
		rules: {
			'mediawiki/no-storage': 'off',
			'no-jquery/no-parse-html-literal': 'off',
			'no-jquery/no-done-fail': 'warn'
		}
	},
	{
		files: rootDirs.selenium,
		extends: [ wikimedia( 'selenium' ) ],
		languageOptions: {
			sourceType: 'module'
		}
	}
] );
