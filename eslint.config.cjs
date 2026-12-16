const eslint = require('@eslint/js')
const typescript = require('@typescript-eslint/eslint-plugin')
const prettier = require('eslint-config-prettier/flat')

module.exports = [
    { ignores: ['src/**/*.spec.ts'] },
    eslint.configs.recommended,
    ...typescript.configs['flat/recommended'],
    prettier,
    {
        files: ['src/**/*.ts'],
        rules: {
            'no-prototype-builtins': 'off',
            '@typescript-eslint/no-empty-object-type': 'off',
        },
    },
]
