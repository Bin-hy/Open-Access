import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"小结（299 字）","description":"两篇论文的合并小结，299 字，控制在 300 字以内","frontmatter":{"title":"小结（299 字）","description":"两篇论文的合并小结，299 字，控制在 300 字以内"},"headers":[],"relativePath":"summary.md","filePath":"summary.md"}');
const _sfc_main = { name: "summary.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="小结-299-字" tabindex="-1">小结（299 字） <a class="header-anchor" href="#小结-299-字" aria-label="Permalink to &quot;小结（299 字）&quot;">​</a></h1><blockquote><p>以下为两篇论文的合并小结，正文共 <strong>299 字</strong>（含标点与英文词），符合&quot;300 字以内&quot;的要求。</p></blockquote><p>两篇论文从跨国并购与贸易融资切入国际商务的金融议题。Khan与Kalisz（2024）以 287笔法国跨国并购为样本，用系统GMM检验长期绩效，发现并购经验与行业相关性显著提升并购后ROA，制度质量与文化相似性对二者关系均具正向调节作用，可见&quot;干中学&quot;与东道国制度环境共同决定跨境收购成败。Alirezaie等（2024）针对中小企业装运前融资难，提出&quot;去中心化数据＋编排式AI&quot;框架：以RDF知识图谱统一机器学习、推理器与大语言模型的输出，原始数据不出域、仅传递洞见，联动现金流预测、贷款定价与风险约束。两者共同表明：国际商务中的金融决策既依赖经验与制度等软条件，也需数据治理与技术架构的硬支撑。</p><h2 id="两篇论文一句话对比" tabindex="-1">两篇论文一句话对比 <a class="header-anchor" href="#两篇论文一句话对比" aria-label="Permalink to &quot;两篇论文一句话对比&quot;">​</a></h2><table tabindex="0"><thead><tr><th>维度</th><th>文献一</th><th>文献二</th></tr></thead><tbody><tr><td>国际商务场景</td><td>跨国并购（跨境直接投资）</td><td>全球供应链中的中小企业贸易融资</td></tr><tr><td>金融问题</td><td>并购后长期经营绩效（ROA）</td><td>装运前贸易融资的可得性、定价与信用风险</td></tr><tr><td>理论 / 方法</td><td>组织学习理论 + 制度基础观；系统 GMM</td><td>神经符号 AI 架构；RDF 知识图谱 + LLM + 推理器</td></tr><tr><td>对&quot;制度&quot;的态度</td><td>制度质量是调节变量，影响经验与行业相关性的回报</td><td>制度合规（数据驻留、隐私、AML/KYC）被内嵌为架构约束</td></tr><tr><td>共同启示</td><td>跨境金融决策既取决于经验与制度等软条件，也依赖数据治理与技术架构的硬支撑</td><td>同左</td></tr></tbody></table></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("summary.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const summary = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  summary as default
};
