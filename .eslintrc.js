// https://docs.expo.dev/guides/using-eslint/
module.exports = {
  extends: "expo",
  ignorePatterns: ["/dist/*"],
  rules: {
    // "react-native/no-inline-styles": "off",
    "import/first": "off",
    "react/display-name": "off", // 关闭警告
  },
};
