export default {
  testEnvironment: "node",

  transform: {
    "^.+\\.ts$": ["@swc/jest"],
  },

  moduleFileExtensions: ["ts", "js"],

  testMatch: ["**/*.spec.ts", "**/*.test.ts"],

  moduleNameMapper: {
    "^@/(.*)\\.js$": "<rootDir>/src/$1",
    "^(\\.{1,2}/.*)\\.js$": "$1",
    "@/(.*)$": "<rootDir>/src/$1",
  },
};
