import js from '@eslint/js';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import prettier from 'eslint-plugin-prettier/recommended';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import storybook from 'eslint-plugin-storybook';
import testingLibrary from 'eslint-plugin-testing-library';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
	js.configs.recommended,
	...tseslint.configs.recommended,
	react.configs.flat.recommended,
	react.configs.flat['jsx-runtime'],
	jsxA11y.flatConfigs.recommended,
	...storybook.configs['flat/recommended'],
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
		},
		settings: { react: { version: 'detect' } },
		plugins: { 'react-hooks': reactHooks },
		rules: {
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'warn',
			'react/prop-types': 'off',
			'react/no-unknown-property': ['error', { ignore: ['sx'] }],
			'jsx-a11y/no-noninteractive-element-to-interactive-role': 'warn',
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
			],
		},
	},
	{
		files: ['**/*.test.{ts,tsx}'],
		...testingLibrary.configs['flat/react'],
	},
	{
		files: ['**/*.stories.{ts,tsx}', '**/__stories__/**'],
		rules: {
			'react-hooks/rules-of-hooks': 'off',
			'react/no-unescaped-entities': 'off',
			'jsx-a11y/anchor-is-valid': 'off',
		},
	},
	prettier,
);
