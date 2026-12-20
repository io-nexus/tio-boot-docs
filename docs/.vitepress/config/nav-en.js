export default [
  "/",
  { text: "文档导航", link: "/zh/guide" },
  {
    text: "Database",
    children: [
      { text: "java-db", link: "https://java-db.io.nexus/01.html" },
      { text: "api-table", link: "https://api-table.io.nexus/01.html" },
      { text: "jooq", link: "/zh/18_jooq/01" },
      { text: "mysql", link: "/zh/20_mysql/01" },
      { text: "postgresql", link: "/zh/19_postgresql/01" },
      { text: "oceanbase", link: "/zh/21_oceanbase/01" }
    ],
  },
  {
    text: "Enjoy",
    children: [{ text: "Enjoy", link: "/zh/11_enjoy/01" }],
  },

  {
    text: "扩展与后台",
    children: [
      { text: "tio-boot-extensions", link: "/zh/74_tio-boot-extensions/" },
      { text: "tio-boot-admin", link: "/zh/75_tio-boot-admin/" },
    ],
  },
  {
    text: "实战项目",
    children: [
      { text: "java-openai", link: "https://java-openai.io.nexus/01.html" },
      { text: "ai_agent", link: "/zh/60_ai-agent/01" },
      { text: "knowlege_base", link: "/zh/61_knowledge-base/01" },
      { text: "voice-agent", link: "/zh/63_voice-agent/01" },
      { text: "ai-search", link: "/zh/62_ai-search/01" },
      { text: "ai-coding", link: "/zh/64_ai-coding/01" },
      { text: "ai-browser", link: "https://deepseek-browser-use.io.nexus/01.html" },
    ],
  },
  {
    text: "tio-cloud",
    children: [
      { text: "Dubbo", link: "/zh/77_dubbo/01" },
      { text: "tio-cloud", link: "/zh/78_tio-cloud/01" },
    ],
  },
  {
    text: "最佳实践",
    children: [{ text: "案例", link: "/zh/76_examples/01" }],
  },

  "/about",
  { text: "AI 检索", link: "/ai-retrieval" },
  {
    text: "Source",
    icon: "info",
    children: [
      { text: "Github", link: "https://github.com/io-nexus/tio-boot", icon: "githb" },
      { text: "Gitee", link: "https://gitee.com/ppnt/tio-boot", icon: "gitee" },
    ],
  },
];
