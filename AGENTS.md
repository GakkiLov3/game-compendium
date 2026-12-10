# AGENTS.md

## 0. 这个项目是什么

CAT105TC / CAT204TC / CAT207TC 三门课的**「不用开口的助教」**：学生卡住时能自己翻到答案的
补充材料站。以 **AY26-27** 为参照学年。

它不是课程材料的副本，也不是课程的第二份讲义。课程本体的规则在
`~/Documents/Work/AY26-27/AGENTS.md`，本文件只写本站自己的规矩。

## 1. 与课程本体的关系：索引，不复制

课程本体在 `~/Documents/Work/AY26-27`（git repo `SonettoGu14/AY26-27`，private）。

| 需要判断的事 | 去课程本体读 |
| --- | --- |
| 某一周到底讲了什么 | `bulletpoints/<COURSE>/W{N}-<type>.bullets.md`（109 个，source of truth） |
| 模块的官方要求 | `CAT105TC/CAT105TC_AY2627.pdf`、`CAT204TC/CAT204TC_AY2627.pdf`、`CAT207TC/CAT207TC_AY2627.pdf` |
| 课件实际长什么样 | `CAT*/Slides/` |
| 评估设计 | `学年共享文件/assessment-plan-ay2627.md`、`<course>/Assessment/` |

方向是**单向**的：本站需要判断「这个点课上讲没讲过」时去读课程本体；课程本体不引用本站，
本站也绝不复制课程正文。两边只共享**术语**（glossary），不共享内容。

## 2. 边界（硬规则）

- 只写课上没有、或课上放不下的东西：前置数学、渲染与 XR 原理、术语、速查、配置排错。
- 不复制 lecture 的措辞、例子和时序。课件里的例子不搬过来。
- 不写任何 assessment 相关的内容：rubric、brief、canary、分数、提交时间，一律不出现。
- 本站不计分、不替代课堂；`start/scope` 那一页负责把这句话说清楚。
- 学生面向页面的措辞禁忌（与课程本体一致）：
    - 不出现 `TA` / 助教 / teaching assistant（本课程不配助教）。
    - 不出现 submit / submission / upload / deadline / 迟交。
    - CAT207TC 相关例子不假设博物馆 / 展厅主题。
- 本站公开，**学生数据永不入库**。

## 3. 双语规则

- 每页必须成对：`src/content/docs/<path>.md` + `src/content/docs/zh/<path>.md`，同路径同 slug。
- Starlight 会在缺中文时回退显示英文页——那是安全网，**不是许可**。只写英文等于破规则。
- 中文按中文写，不逐行翻译：同结构、同例子、同顺序，措辞自然。
- 术语以 `src/content/docs/glossary/index.md`（英文）和 `zh/glossary/index.md` 为准；中文说法以用户确认过的版本为最终基准，确认后英文表同步跟上。
- 两版结构必须对应（小节标题一一对上），否则学生切换语言会迷路。
- **内容基准随流程变化**：AI 起草阶段两版同源；用户精修过中文之后，那一页的中文就是内容基准，英文跟着改（见第 11 节）。

## 4. 目录结构

```
astro.config.mjs            site/base、locales、sidebar、editLink、head（访问计数脚本）
src/content.config.ts       内容集合定义（Starlight docsLoader）
src/content/docs/           英文（root locale，直接挂在 / 下）
  index.md                  首页：定位 + 「先看哪一页」表
  start/scope.md            使用说明与边界
  maths/                    游戏里真正用到的数学（向量与点乘已写）
  shaders/                  着色器原理与效果分解
  narrative/                叙事手法：情节层（麦高芬、英雄之路、高概念）
  narrative/worldbuilding/  世界层：世界观总览 + 高魔、赛博朋克、洛夫克拉夫特式
  xr/                       XR 尺度、舒适度、词汇
  glossary/                 四张术语表（数学与空间 / 渲染与着色器 / XR / C# 与 Unity）
  reference/                速查与配置（尚未写）
src/content/docs/zh/        简体中文，路径与英文一一对应
src/styles/custom.css       details 折叠块与访问计数的样式
public/views.js             GoatCounter 单页计数
scripts/check-links.mjs     构建后检查所有站内链接
```

**板块是主题，不是课程。** 每个 section 是一个独立主题 —— `maths/`（数学）、`shaders/`
（着色器）、`narrative/`（叙事手法）、`xr/`。新增板块按主题命名，不要按课程或周次命名。正文也
不依赖课程进度：一页只在「这个概念第一次出现在学生手上」时有用，跟它是第几周讲的无关。
`src/content/docs/index.md` 的「先看哪一页」表是**唯一**允许把主题映射到课程情境的地方 —— 它是
索引，不是结构。

**叙事板块分两层组织。** `astro.config.mjs` 的 `sidebar` 里 `Narrative`（
`translations: { 'zh-CN': '叙事手法' }`）下挂 Overview、子组 `Narrative structure`（`叙事结构`）
和子组 `Worldbuilding`（`世界观`）。情节层的三页（麦高芬、英雄之路、高概念）在
`Narrative structure` 下；世界层是 `narrative/worldbuilding/` 目录，`index.md` 是总览、下面挂
具体设定类型（高魔、赛博朋克、洛夫克拉夫特式）。新增类型照这个结构加。板块 `index.md` 的
frontmatter `title` 是该板块的页标题（`Narrative` / `叙事手法`），侧栏里的短标签用
`sidebar.label`（`Overview` / `概览`）。


## 5. 加一页

1. 写 `src/content/docs/<section>/<slug>.md`（英文）和 `src/content/docs/zh/<section>/<slug>.md`（中文），
   两个文件的 frontmatter 各自写 `title`
2. `astro.config.mjs` 的 `sidebar` 里加一项 `{ slug: '<section>/<slug>' }`；若新页标题是新的中文说法，
   它在侧栏自动取中文页的 `title`，不需要额外配置
3. 该 section 的 index 表格里加一行（状态写 已写 / 计划中）
4. 相关页面双向加内链；内链写**相对路径**到源文件（`../glossary/index.md`），构建时会改写成 URL。
   不要写 `.en.md` / `.zh.md`，两个语言共用同一份链接
5. 需要折叠问答块用 `<details>`（空行分隔 Markdown 正文），需要分栏对比用
   `<Tabs>` / `<TabItem>`（文件后缀改成 `.mdx` 并 import）
6. `npm run build && npm run check:links`

## 6. 命令

```bash
npm install
npm run dev          # http://localhost:4321/cat-companion/
npm run build        # 产物在 dist/
npm run check:links  # 构建后校验所有站内链接
```

CI 跑的是 `npm run build` + `npm run check:links`。

## 7. 部署与仓库

- 仓库：`SonettoGu14/cat-companion`
- 站点：`https://sonettogu14.github.io/cat-companion/`
- 仓库 Settings → Pages → Build and deployment → Source 选 **GitHub Actions**
- **改名或换 GitHub 用户名要同步改两处**：`astro.config.mjs` 的 `site` 和 `base`
  （`base` 是仓库名，自定义域名时改成 `/`）。

## 8. 技术约束（踩过的坑，别再试）

- 语言用**目录**区分，不用后缀：英文在 `src/content/docs/`，中文在 `zh/` 下，两边同路径同
  slug。`astro.config.mjs` 的 `defaultLocale: 'root'` 让英文留在 `/`、中文在 `/zh/`。
- `sidebar` 里的 `translations` 键写 **`'zh-CN'`**（语言的 lang code），写 `'zh'` 不生效，
  侧栏会显示英文。
- 站内链接写相对路径到源 `.md` 文件。Starlight 不会自动改写相对链接，所以这里靠
  `npm run check:links` 在构建后的产物上验证 —— 不要只看构建是否成功。
- `theme.font: false` 的年代已经过去，但**仍然不要引入 Google Fonts**：大陆不通。默认字体就是
  系统字体。
- 不用 LaTeX / MathJax：那是 CDN 依赖（jsdelivr / unpkg 在大陆不稳）。数学写成代码块或纯文本。
- 不用 mermaid，理由同上。要图就用表格或 ASCII。
- 访问计数是 GoatCounter（`public/views.js`）。本地预览不统计；`location.pathname` 带
  `/cat-companion/` 前缀，**换自定义域名会让历史计数断档**。
- Material for MkDocs 已于本次迁移废弃，2027-05-05 EOL 与我们无关了。

## 9. 学年推进（AY26-27 → AY27-28）

正文与课程解耦，多数页面跨年复用。换学年只需要：

1. 更新 `src/content/docs/index.md` 与 `zh/index.md` 的「先看哪一页」表里的课程编号和周次
2. 按新出现的缺口加页（对应 section 表格里 planned → 已写）
3. `maths/` `shaders/` `glossary/` 的正文不需要动

## 10. 写作口径

- 每页只答一个问题，十分钟读完；超过就拆。
- 结尾必有「自检」（`<details>` 折叠答案），让人能自己确认有没有落地。
- 直接、给结论、不铺垫；示例用最小可运行的片段。
- 学生页面不写只有教师看得懂的话（不引用 `bulletpoints`、不引用内部文件路径）。

## 11. 分工与迭代流程

这是本项目固定的合作方式，按顺序执行，不要跳过中间那一步。

**第 1 轮：AI 起草，两版同时上线。**
AI 写 `<path>.md` 与 `zh/<path>.md`，英文和中文一起提交，不要只交英文也不要只交中文。
这一轮的中文是「能读的初稿」，不是终稿。

**第 2 轮：用户精修中文。**
用户会改中文：换更自然、更像人说的话，改成学生真正想看到的说法，也可能删掉整段或换例子。
AI 在这一轮**不插手中文**：不改用户改过的措辞、不「顺带润色」、不把它折中成两版都像的样子。

**第 3 轮：AI 把中文同步成英文。**
用户说完改动（或直接改完文件）之后，AI 的职责是把**精修后的中文**忠实翻译成英文并提交：

- 英文以这版中文为内容基准：结构、例子、顺序、取舍都跟中文走。
- 翻译，不是重写。不趁这个机会加内容、加例子、加 AI 自己觉得更好的表述。
- 中文删掉的段落，英文也删；中文新加的例子，英文补上。
- 术语按 glossary 对齐；如果用户改的是术语本身，两边术语表一起改。
- 改完重新构建、`npm run check:links`、上线。

**一句话概括**：AI 出初稿 → 用户定内容和语气（中文）→ AI 把定稿翻译成英文 → 上线。

**禁止**：
- 不要在两版不一致时「以英文为准」把用户的中文改回去（第 3 节的老规则已经被这一条取代）。
- 不要交付「中文是英文的逐句翻译」的页面，也不要交付两版说法不一致的页面。
- 用户没要求时，不要自行重写已定稿页面的中文。
