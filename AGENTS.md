# AGENTS.md

## 0. 这个项目是什么

**游戏百科（Game Compendium）**：一个双语、广而浅的游戏设计与游戏开发参考站。服务对象是
现在和将来在本专业学习游戏的学生，不绑定任何课程编号。

形态接近 DK 百科：准确、具体、一句话一个事实；先给现象再给解释；用分解和可交互的组件代替
类比。以网页为第一形态；将来内容足够时整理成书是副产品，不是设计约束。

它不是课程材料的副本，也不是课程的第二份讲义。课程本体的规则在
`~/Documents/Work/AY26-27/AGENTS.md`，本文件只写本站自己的规矩。

## 1. 与课程本体的关系：索引，不复制

课程本体在 `~/Documents/Work/AY26-27`（git repo `GakkiLov3/AY26-27`，private）。

| 需要判断的事 | 去课程本体读 |
| --- | --- |
| 某一周到底讲了什么 | `bulletpoints/<COURSE>/W{N}-<type>.bullets.md`（109 个，source of truth） |
| 模块的官方要求 | `CAT105TC/CAT105TC_AY2627.pdf`、`CAT204TC/CAT204TC_AY2627.pdf`、`CAT207TC/CAT207TC_AY2627.pdf` |
| 课件实际长什么样 | `CAT*/Slides/` |
| 评估设计 | `学年共享文件/assessment-plan-ay2627.md`、`<course>/Assessment/` |

方向是**单向**的：本站需要判断「这个点课上讲没讲过」时去读课程本体；课程本体不引用本站，
本站也绝不复制课程正文。两边只共享**术语**（glossary），不共享内容。

本站可以写课程之外的内容。判断「课上讲没讲过」时以课程本体为准；判断「这个站该不该有」
时以第 9 节的 A/B 为准。

## 2. 边界（硬规则）

- 只写前置知识、原理、术语、速查和配置排错这类「课上放不下」的东西。
- 不复制 lecture 的措辞、例子和时序。课件里的例子不搬过来。
- 不写任何 assessment 相关的内容：rubric、brief、canary、分数、提交时间，一律不出现。
- 本站不计分、不替代课堂；`start/scope` 那一页负责把这句话说清楚。
- 学生面向页面的措辞禁忌（与课程本体一致）：
    - 不出现 `TA` / 助教 / teaching assistant（本课程不配助教）。
    - 不出现 submit / submission / upload / deadline / 迟交。
    - 例子不假设某一个具体的 brief 或主题（例如不默认 CAT207TC 是博物馆 / 展厅）。
- 图必须自己画或自己截图：不搬 DK 或其他书、网站的图（版权）。
- 本站公开，**学生数据永不入库**。
- 许可（硬规则）：正文与图 = **CC BY-NC-SA 4.0**；代码（组件、脚本、代码示例）= **MIT**。
  根目录的 `LICENSE` / `LICENSE-CODE` 与 `/license` 页是唯一出处；改许可要一起改这三处。
- 引用外部材料：默认**只链接，不复制**。短引用可以，但要署名。
    - ARR 或许可不明的（Game Programming Patterns、The Book of Shaders）：只链接。
    - CC BY（如 awesome-game-design）：可改编，署名。
    - CC BY-SA（Wikibooks、维基百科）：与本站的 NC-SA 不兼容，只链接。
    - CC BY-NC-SA（如 The Level Design Book）：可为本站改编（署名、保持 NC-SA），但**不得进书**。
- 出书时正文必须原创：外部 NC / SA / ARR 材料只能引用，不能改写后收入。作者自己的正文可以
  进商业版本（CC 是非独占的），但读者仍然可以非商业转发——所以书应当是扩写版，而不是站点的
  打印版。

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
src/components/widgets/     交互组件，一个概念一个 .astro（约定见第 12 节）
src/content/docs/           英文（root locale，直接挂在 / 下）
  index.md                  首页：定位 + 「从这里开始」表
  start/scope.md            使用说明与边界
  maths/                    游戏里真正用到的数学（向量与点乘已写）
  shaders/                  着色器原理与效果分解
  design/                   游戏设计：循环、机制、数值、关卡、UX（已列计划）
  narrative/                叙事手法：情节层（麦高芬、英雄之路、高概念）
  narrative/worldbuilding/  世界层：世界观总览 + 高魔、赛博朋克、洛夫克拉夫特式
  production/               制作流程：范围、计划、测试、发布（已列计划）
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
不依赖课程进度：一页只在「这个概念第一次出现在读者手上」时有用，跟它是第几周讲的无关。
首页的「从这里开始」表按**任务**组织，不写课程编号和周次。

**学科树 + 任务路径，一套内容。** 学科树是骨架：目录、侧栏、板块 index。任务路径是几条精选
的有序链接（例如「我想做一场 Boss 战」→ 预警 → 伤害类型 → 难度曲线 → 打击感），指向同一批
条目，不复制正文。路径等条目够了再加，现在只维护学科树。

**设计和制作两个板块已先列出计划条目**，写在各自 `index.md` 的表格里；想写哪一页就从那张表
挑，写完把状态改成「已写」，再按第 5 节加页。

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
   `<Tabs>` / `<TabItem>`
6. 需要交互组件：文件后缀改成 `.mdx`，`import X from '@/components/widgets/X.astro'`，
   在正文里写 `<X lang="en" />` 或 `<X lang="zh" />`（约定见第 12 节）
7. `npm run build && npm run check:links`

## 6. 命令

```bash
npm install
npm run dev          # http://localhost:4321/game-compendium/
npm run build        # 产物在 dist/
npm run check:links  # 构建后校验所有站内链接
```

CI 跑的是 `npm run build` + `npm run check:links`。

## 7. 部署与仓库

- 仓库：`GakkiLov3/game-compendium`
- 站点：`https://gakkilov3.github.io/game-compendium/`
- 许可：根目录 `LICENSE`（正文，CC BY-NC-SA 4.0）与 `LICENSE-CODE`（代码，MIT）；页面见 `/license`。
- 仓库 Settings → Pages → Build and deployment → Source 选 **GitHub Actions**
- **改仓库名或换 GitHub 用户名，要同步改四处**：`astro.config.mjs` 的 `site` 和 `base`
  （`base` 是仓库名，自定义域名时改成 `/`）、`public/views.js` 里的站点前缀，以及
  `src/scripts/lang-redirect.js` 里的 `BASE`。旧 URL 不会保留，
  `scripts/check-links.mjs` 从 sitemap 读 origin/base，不用改。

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
- 不用 mermaid，理由同上。要图就用表格、ASCII 或 `src/components/widgets/` 里的组件。
- 访问计数是 GoatCounter（`public/views.js`）。本地预览不统计；计数用的 path 已经**去掉仓库前缀**，
  只按内容路径计，所以改仓库名 / 换域名都不会再断档。换 GoatCounter 账号时改 `GC_HOST` 一处。
- 语言重定向：`src/scripts/lang-redirect.js` 在构建时内联进 `<head>`（见 `astro.config.mjs`）。
  中文浏览器第一次访问英文页会自动去 `/zh/`；在语言选择器里选过一次就写进 `localStorage`
  的 `gc-lang`，之后不再自动跳。文件里的 `BASE` 要和 `astro.config.mjs` 的 `base` 同步改。
- Material for MkDocs 已于本次迁移废弃，2027-05-05 EOL 与我们无关了。

## 9. 内容增长：先 A 后 B

- **A（先写）**：本专业学生反复卡住的那类问题。一页解决一个，写完就能用。
- **B（再扩）**：更宽的游戏设计与开发话题，仍然「广而浅」：说清它是什么、有哪些方向、去哪继续。
- 不按课程进度排。新页只在缺口重复出现到值得写时出现，不承诺日期。
- 每个板块的 index 维护「已写 / 计划中」两张表：它是写作 backlog，也是将来书的目录雏形。
- 首页只放少量入口，不做成完整目录；完整索引（知识地图）单独一页，确定后再加。

## 10. 写作口径

- 每页只答一个问题；**条目一屏，指南十分钟**，超过就拆。
- 指南结尾必有「自检」（`<details>` 折叠答案）；**条目不设自检**，用「另见」收尾。
- 直接、给结论、不铺垫；示例用最小可运行的片段。
- 学生页面不写只有教师看得懂的话（不引用 `bulletpoints`、不引用内部文件路径）。
- 风格参照 DK 百科：准确、具体、一句话一个事实；用具体名词和数字，不用形容词堆叠；
  先给例子再解释；用分解和对照讲机制，少用比喻；中性语气，无第一人称、无玩笑、无营销词。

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

## 12. 交互组件（widgets）

组件放在 `src/components/widgets/`，一个概念一个文件，命名 `<Concept>Demo.astro`。页面用
`import X from '@/components/widgets/X.astro'` 引入（`@` → `src`，见 `astro.config.mjs` 的
`vite.resolve.alias`）。

**硬性约定**

1. **服务端渲染首帧。** 组件默认输出完整的静态 SVG/HTML 和数字；`<script>` 只做增强。
   JS 没加载、加载失败、打印时，读者仍能看懂它。
2. **不引入客户端框架。** 用 Astro 组件自带的 `<script>` + 原生 DOM/SVG。只有真正需要三维时
   才在该组件里动态 `import('three')`；能用一个滑块说清的，不要上 Three.js。
3. **文案进组件，正文留页面。** UI 标签（图例、读数、提示）放在组件内的 copy 字典里，按
   `lang` 取；页面正文、例子、结论留在 `.mdx`。props 至少接收 `lang: 'en' | 'zh'`。
4. **数字必须和正文对得上。** 读数、阈值、公式要和同一页的文字一致；改了一边就改另一边。
5. **无障碍。** 可交互元素要有 `role` / `tabindex` / 键盘事件；能用原生
   `<input type="range">` 就不要自己实现拖拽。焦点必须可见。
6. **深浅色都测。** 颜色用 CSS 变量，在 `:global([data-theme='dark'])` 里覆盖；不要写死只适合
   浅色的颜色。
7. **不横向溢出。** 390px 视口下 `document.documentElement.scrollWidth` 必须等于视口宽度。
8. **多实例安全。** 根元素带 `data-<name>`，脚本用 `querySelectorAll` 初始化，不要依赖页面级 id。

**布局**

卡片：边框 + 图例 + 图 + 读数。窄屏单列，宽屏两列（断点 680px）。图用 `viewBox` 自适应，
不写固定像素宽。

**放置**

放在它解释的那段文字之后、结论之前：先给现象，再给能动手的东西，再给结论。组件不能是唯一的
解释——把组件删掉，这一页仍然要读得通。

## 13. 三层内容：术语 / 条目 / 指南

一个概念只有一个家，三选一：

| 层 | 长度 | 放在哪 | 结尾 |
| --- | --- | --- | --- |
| 术语 | 一行 | `glossary` 的表 | — |
| 条目 | 一屏，300–500 字 | `<section>/<slug>.md` | 「另见」+ 可选「继续读」 |
| 指南 | 十分钟 | `<section>/<slug>.mdx`（需要组件时） | 「自检」 |

**条目模板**（顺序固定）：

1. 一句话定义——第一段就是它，不铺垫。
2. 它解决什么问题，或者为什么有人关心。
3. 3–5 个主要方向，每条一行；已经存在的页面直接链，还没有的只写文字。
4. 一个最小例子，具体到能想象出画面。
5. 「另见」：站内 2–4 个相关条目，**只链已经存在的页面**。
6. 可选「继续读」：1–2 个外部资源，注明它是什么（书 / 交互页 / 视频）和许可，遵守第 2 节。

**规则**

- 条目不做章节，不写「本节将……」。第一句就是定义。
- 条目里不展开指南的内容：需要展开时，链到指南。
- 条目之间用「另见」横连，不靠目录层级表达关系。
- 条目写完，把板块 `index.md` 表里那一行改成「已写」并加链接，侧栏加 `{ slug }`。
- 一篇写完就上线，不等一批。
