import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"","description":"","frontmatter":{"layout":"home","hero":{"name":"叶子彤 · 课程作业","text":"金融英文文献精读","tagline":"两篇开放获取论文｜原文译文对照 + 300 字小结","image":{"src":"/hero.svg","alt":"原文与译文对照"},"actions":[{"theme":"brand","text":"开始阅读 · 文献一","link":"/papers/paper1"},{"theme":"alt","text":"文献二 · 贸易融资","link":"/papers/paper2"},{"theme":"alt","text":"查看小结","link":"/summary"}]},"features":[{"title":"文献一 · 跨国并购与长期绩效","details":"Khan & Kalisz (2024), Economies 12(7):172。以 287 笔法国企业跨国并购为样本，系统 GMM 检验并购经验、行业相关性、制度质量与文化相似性对并购后 ROA 的影响。","link":"/papers/paper1","linkText":"阅读全文对照"},{"title":"文献二 · 中小企业贸易融资","details":"Alirezaie 等 (2024), JRFM 17(1):38。提出\\"去中心化数据 + 编排式 AI\\"框架，用 RDF 知识图谱、微调 LLM 与推理器打通装运前贸易融资。","link":"/papers/paper2","linkText":"阅读全文对照"},{"title":"左右双栏 · 逐段对照","details":"每段左栏为期刊英文原段，右栏为中文译文；表格保留原始数据并译出表头，RDF 代码块保持原样，参考文献按学术惯例不译。","link":"/overview","linkText":"检索与选文说明"}]},"headers":[],"relativePath":"index.md","filePath":"index.md"}');
const _sfc_main = { name: "index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h2 id="这个网站是什么" tabindex="-1">这个网站是什么 <a class="header-anchor" href="#这个网站是什么" aria-label="Permalink to &quot;这个网站是什么&quot;">​</a></h2><p>本网站是金融方向两篇 <strong>开放获取（Open Access，CC BY 4.0）</strong> 英文论文的精读材料，由<strong>必应国际版</strong>检索选定，全文按段落做成 <strong>英文原文 / 中文译文</strong> 左右对照，适合专业英语精读、学术写作参考与课堂展示。两篇原文 PDF 一并存放在仓库 <code>原文PDF/</code> 目录中，可随时核对。</p><table tabindex="0"><thead><tr><th>序号</th><th>文献</th><th>期刊 / DOI</th><th>主题</th></tr></thead><tbody><tr><td>1</td><td>Post-Acquisition Operating Performance of Acquiring Firms following Cross-Border Mergers and Acquisitions</td><td><em>Economies</em> 2024, 12(7), 172 · <a href="https://doi.org/10.3390/economies12070172" target="_blank" rel="noreferrer">10.3390/economies12070172</a></td><td>跨国并购（国际商务）与收购方财务绩效</td></tr><tr><td>2</td><td>Decentralized Data and Artificial Intelligence Orchestration for Transparent and Efficient SMEs Trade Financing</td><td><em>JRFM</em> 2024, 17(1), 38 · <a href="https://doi.org/10.3390/jrfm17010038" target="_blank" rel="noreferrer">10.3390/jrfm17010038</a></td><td>中小企业贸易融资（金融）与全球供应链</td></tr></tbody></table><h2 id="快速导航" tabindex="-1">快速导航 <a class="header-anchor" href="#快速导航" aria-label="Permalink to &quot;快速导航&quot;">​</a></h2><ul><li><a href="/papers/paper1">文献一：跨国并购后收购方的并购后经营绩效</a> —— 摘要、引言、文献综述、4 组假设、GMM 方法、3 张结果表、讨论、结论、局限、附录</li><li><a href="/papers/paper2">文献二：面向透明高效的中小企业贸易融资</a> —— 引言、相关工作、架构与材料、学习与推理、概念验证、讨论、结论</li><li><a href="/summary">小结（299 字）</a> —— 两篇论文的合并小结，严格控制在 300 字以内</li><li><a href="/overview">检索与选文说明</a> —— 必应国际版检索式、筛选标准、翻译处理约定</li></ul><blockquote><p>提示：页面顶部可切换浅色 / 深色模式；右上角搜索框支持全文检索（如搜 &quot;GMM&quot;&quot;知识图谱&quot;&quot;制度质量&quot;）。</p></blockquote></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};
