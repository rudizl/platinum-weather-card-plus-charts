module.exports = {
    parser: "@typescript-eslint/parser",
    parserOptions: {
        ecmaVersion: 2022,
        sourceType: "module"
    },
    extends: [
        "plugin:@typescript-eslint/recommended"
    ],
    rules: {},
    overrides: [
        {
            // the tests reach into the card: a non-null assertion on a query, or an any for a private field, is how they read it
            files: ["test/**/*.ts"],
            rules: {
                "@typescript-eslint/no-non-null-assertion": "off",
                "@typescript-eslint/no-explicit-any": "off",
                // an argument a stub has to take, or a key left out of a copy with a rest, is named with a leading underscore
                "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_", ignoreRestSiblings: true }]
            }
        }
    ]
};
