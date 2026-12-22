# 国际商务与金融英文文献精读 · 原文 / 译文对照

<p>
  <a href="https://papers-yzt.gataccay.com"><img alt="在线网站" src="https://img.shields.io/badge/在线网站-papers--yzt.gataccay.com-3b6cf6?style=flat-square"></a>
  <a href="https://creativecommons.org/licenses/by/4.0/"><img alt="License" src="https://img.shields.io/badge/License-CC%20BY%204.0-2ea44f?style=flat-square"></a>
  <img alt="Papers" src="https://img.shields.io/badge/论文-2%20篇%20·%20MDPI%20开放获取-7c5cff?style=flat-square">
  <img alt="VitePress" src="https://img.shields.io/badge/Site-VitePress%201.x-00b894?style=flat-square">
  <img alt="Deploy" src="https://img.shields.io/badge/Deploy-Cloudflare%20Pages-f38020?style=flat-square">
</p>

> **在线阅读**：<https://papers-yzt.gataccay.com> —— 左右双栏逐段对照，支持手机端、深色模式与全文搜索。
>
> 课程作业 · **叶子彤** · 2026

---

## 目录

- [项目简介](#项目简介)
- [文献一览](#文献一览)
- [仓库结构](#仓库结构)
- [在线阅读站](#在线阅读站)
- [翻译与排版规范](#翻译与排版规范)
- [检索与选文](#检索与选文)
- [小结（299 字）](#小结299-字)
- [本地开发与部署](#本地开发与部署)
- [版权与引用](#版权与引用)

---

## 项目简介

本仓库收录 **两篇开放获取（Open Access，CC BY 4.0）金融类英文论文**的全文精读材料。两篇文献由 **必应国际版** 检索选定，主题落在国际商务的两个金融切面：

| 方向 | 议题 | 方法 |
|---|---|---|
| 国际商务 · 跨境并购 | 跨国并购能否改善收购方的长期经营绩效 | 287 笔法国企业跨国并购，两步系统 GMM 动态面板 |
| 国际商务 · 贸易融资 | 中小企业装运前贸易融资的信任与数据难题 | 神经符号架构设计（RDF 知识图谱 + 微调 LLM + 形式化推理器） |

每篇文献均提供三重交付：

1. **英文原文 PDF** —— 存放在 [`原文PDF/`](./原文PDF/)，与期刊版本一致，便于核对；
2. **逐段对照译文** —— 存放在 [`中文译文/`](./中文译文/)，`【原文】` 与 `【译文】` 段落成对，Markdown 原生可读；
3. **在线阅读网站** —— `site/` 目录下的 VitePress 站点，部署于 Cloudflare Pages，将对照段落渲染为左右双栏卡片。

---

## 文献一览

| # | 标题 | 作者 · 期刊 | DOI | 译文 | 原文 |
|---|---|---|---|---|---|
| 01 | Post-Acquisition Operating Performance of Acquiring Firms following Cross-Border Mergers and Acquisitions | Khan & Kalisz, *Economies* 2024, 12(7), 172 | [10.3390/economies12070172](https://doi.org/10.3390/economies12070172) | [阅读译文](./中文译文/01-跨国并购后收购方经营绩效（原文+译文对照）.md) | [原文 PDF](./原文PDF/01-跨国并购后收购方经营绩效（Khan与Kalisz-2024）.pdf) |
| 02 | Decentralized Data and Artificial Intelligence Orchestration for Transparent and Efficient SMEs Trade Financing | Alirezaie et al., *JRFM* 2024, 17(1), 38 | [10.3390/jrfm17010038](https://doi.org/10.3390/jrfm17010038) | [阅读译文](./中文译文/02-中小企业贸易融资与去中心化AI（原文+译文对照）.md) | [原文 PDF](./原文PDF/02-中小企业贸易融资与去中心化AI（Alirezaie等-2024）.pdf) |

**文献一 · 跨国并购与并购后绩效**：以 2000—2022 年 287 笔法国企业跨国并购为样本，检验并购经验、行业相关性、制度质量与文化相似性对并购后 ROA 的影响；发现「连续收购经验」与「行业相关性」显著提升并购后绩效，且东道国制度质量与文化相似性对两者关系均具正向调节作用。

**文献二 · 中小企业贸易融资与去中心化 AI**：针对装运前贸易融资中信息不对称与数据隐私的两难，提出「去中心化数据 + 编排式 AI」框架——原始数据不出域、仅传递洞见，以 RDF 知识图谱统一机器学习、推理器与大语言模型的输出，联动现金流预测、贷款定价与风险约束规则。

---

## 仓库结构

```
.
├── README.md                                    # 项目总览（本文件）
├── 原文PDF/                                     # 两篇论文的期刊原文 PDF
│   ├── 01-跨国并购后收购方经营绩效（Khan与Kalisz-2024）.pdf
│   └── 02-中小企业贸易融资与去中心化AI（Alirezaie等-2024）.pdf
├── 中文译文/                                    # 全文原文 + 译文逐段对照（Markdown）
│   ├── 01-跨国并购后收购方经营绩效（原文+译文对照）.md
│   ├── 02-中小企业贸易融资与去中心化AI（原文+译文对照）.md
│   └── 小结（299字）.md
└── site/                                        # VitePress 在线阅读站（Cloudflare Pages）
    ├── index.md                                 # 首页
    ├── overview.md                              # 检索与选文说明
    ├── summary.md                               # 小结 + 两篇一句话对比
    ├── papers/paper1.md · paper2.md             # 两篇全文对照页
    ├── public/                                  # favicon、首页插图
    └── .vitepress/
        ├── config.mts                           # 站点配置（导航、侧栏、搜索、页脚）
        ├── bilingual.ts                         # 自定义 markdown-it 插件：段落对 → 双栏卡片
        └── theme/                               # 主题入口 + 对照排版样式
```

> `site/papers/` 下的页面由 `中文译文/` 中的文档同步而来：**修改译文后请同步更新站点页面**（见下文「本地开发与部署」）。

---

## 在线阅读站

**访问地址**：<https://papers-yzt.gataccay.com>

| 能力 | 说明 |
|---|---|
| 双栏逐段对照 | 每段左栏为英文原段（标注 `EN · 原文`），右栏为中文译文（标注 `中文 · 译文`）；≤ 860px 窄屏自动上下堆叠 |
| 全文检索 | 本地索引，支持检索 `GMM`、`知识图谱`、`制度质量` 等术语 |
| 阅读辅助 | 页面目录（大纲）、上一篇 / 下一篇、深色模式、移动端适配 |
| 学术呈现 | 公式经 MathJax 渲染；表格保留原始数值并译出表头；RDF 代码块原样保留 |
| 部署 | 推送 `main` 分支后由 Cloudflare Pages 自动构建发布 |

站点页面结构：首页（`/`）→ 检索与选文说明（`/overview`）→ 文献一（`/papers/paper1`）· 文献二（`/papers/paper2`）→ 小结（`/summary`）。

---

## 翻译与排版规范

- **段落级对照**：`**【原文】**` 为期刊英文原段，`**【译文】**` 为对应中文翻译；一个英文段落对应一个译文段落，不合并、不拆分。
- **表格**：保留原始数值与显著性标记，表头与变量名译为中文并附英文原名；不改变数据。
- **公式**：保持原样，仅译公式后的变量说明。
- **代码块**：RDF 三元组、SPARQL 查询等代码保持原样，仅翻译自然语言查询与模型回复。
- **术语**：首次出现时附英文原词，如「广义矩估计（GMM）」「制度基础观（institutional-based view）」「装运前融资（pre-shipment finance）」。
- **参考文献**：按学术惯例保留英文原貌，不作翻译。
- **图表说明**：原文 Figure 1—4 未转载图片，以文字说明保留，可对照 `原文PDF/` 查看原图。

---

## 检索与选文

1. **检索入口**：必应国际版（`www.bing.com`，英文检索，限定开放获取来源）。
2. **检索式（示例）**：
   - `open access journal article international business finance FDI cross-border M&A firm performance 2024 MDPI`
   - `open access "digital finance" OR "trade finance" SME export international business journal article 2023 2024`
3. **筛选标准**：
   - 主题归属国际商务（跨国并购 / 跨境供应链与贸易融资）；
   - 核心议题为金融、财务问题（绩效、融资、信用风险、定价）；
   - 全文开放获取（CC BY），便于完整对照翻译与合法分享；
   - 2024 年发表、篇幅适中（各 10 页左右）、方法与结论清晰，适合作为专业英语精读材料。

---

## 小结（299 字）

两篇论文从跨国并购与贸易融资切入国际商务的金融议题。Khan与Kalisz（2024）以 287笔法国跨国并购为样本，用系统GMM检验长期绩效，发现并购经验与行业相关性显著提升并购后ROA，制度质量与文化相似性对二者关系均具正向调节作用，可见"干中学"与东道国制度环境共同决定跨境收购成败。Alirezaie等（2024）针对中小企业装运前融资难，提出"去中心化数据＋编排式AI"框架：以RDF知识图谱统一机器学习、推理器与大语言模型的输出，原始数据不出域、仅传递洞见，联动现金流预测、贷款定价与风险约束。两者共同表明：国际商务中的金融决策既依赖经验与制度等软条件，也需数据治理与技术架构的硬支撑。

> 另见 [`中文译文/小结（299字）.md`](./中文译文/小结（299字）.md) 与站点 `/summary` 页。

---

## 本地开发与部署

```bash
cd site
npm install
npm run dev        # 本地开发：http://localhost:5173
npm run build      # 构建产物输出到 site/.vitepress/dist
npm run preview    # 本地预览构建结果：http://localhost:4173
```

### Cloudflare Pages 部署

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，选择本仓库 `Bin-hy/Open-Access`。
2. 构建设置：

   | 配置项 | 值 |
   |---|---|
   | Root directory | `site` |
   | Build command | `npm run build` |
   | Build output directory | `.vitepress/dist` |
   | 环境变量 | `NODE_VERSION=20`（可选） |

3. 保存并部署，获得 `*.pages.dev` 链接；绑定自定义域名 `papers-yzt.gataccay.com` 后即可对外访问。此后每次 `git push` 到 `main` 自动重新部署。

> 不接 Git 也可本地发布：`cd site && npm run build && npx wrangler pages deploy .vitepress/dist --project-name=open-access-papers`。

### 技术实现要点

- **框架**：VitePress 1.x（Vue 3 + Vite），Markdown 驱动、静态输出；
- **对照排版**：`.vitepress/bilingual.ts` 为自定义 markdown-it 插件，在渲染阶段识别 `**【原文】**` / `**【译文】**` 段落对，包裹为 `.bi-pair` 双栏容器并剥离标签文字，因此译文源文件无需为排版改动；
- **公式**：`markdown-it-mathjax3` 渲染 LaTeX 公式；
- **搜索**：VitePress 内置本地搜索（MiniSearch），构建时生成索引。

---

## 版权与引用

- 两篇原文版权归各自作者所有，均以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可发表（MDPI 开放获取）；本仓库中文译文为学习研究用途的演绎作品，同样以 **CC BY 4.0** 共享，转载或引用请保留原作者、期刊、DOI 与本仓库出处。
- 引用原文请使用期刊官方引用格式（见各篇文首「出处」与文末参考文献）。

```bibtex
@article{khan2024post,
  title   = {Post-Acquisition Operating Performance of Acquiring Firms following Cross-Border Mergers and Acquisitions},
  author  = {Khan, Aamir and Kalisz, David},
  journal = {Economies},
  year    = {2024},
  volume  = {12},
  number  = {7},
  pages   = {172},
  doi     = {10.3390/economies12070172}
}

@article{alirezaie2024decentralized,
  title   = {Decentralized Data and Artificial Intelligence Orchestration for Transparent and Efficient Small and Medium-Sized Enterprises Trade Financing},
  author  = {Alirezaie, Marjan and Hoffman, William and Zabihi, Paria and Rahnama, Hossein and Pentland, Alex},
  journal = {Journal of Risk and Financial Management},
  year    = {2024},
  volume  = {17},
  number  = {1},
  pages   = {38},
  doi     = {10.3390/jrfm17010038}
}
```
