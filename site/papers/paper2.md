---
title: 文献二：面向透明高效的中小企业贸易融资
description: Alirezaie et al. (2024), JRFM 17(1):38 — 全文原文与中文译文逐段对照
outline: [2, 3]
---

# 文献二：面向透明高效的中小企业贸易融资——去中心化数据与人工智能编排

**英文标题**：Decentralized Data and Artificial Intelligence Orchestration for Transparent and Efficient Small and Medium-Sized Enterprises Trade Financing

**作者**：Marjan Alirezaie（Flybits Labs；多伦多都会大学创意人工智能中心）、William Hoffman（Flybits Labs）、Paria Zabihi（多伦多都会大学工程与建筑科学学院）、Hossein Rahnama（MIT 媒体实验室；多伦多都会大学 RTA 媒体学院）、Alex Pentland（MIT 媒体实验室）

**出处**：*Journal of Risk and Financial Management* 2024, 17(1), 38. https://doi.org/10.3390/jrfm17010038

**收稿**：2023-11-22；**修回**：2024-01-08；**录用**：2024-01-11；**在线发表**：2024-01-18

---

## 摘要（Abstract）

**【原文】** The complexities arising from disparate data sources, conflicting contracts, residency requirements, and the demand for multiple AI models in trade finance supply chains have hindered small and medium-sized enterprises (SMEs) with limited resources from harnessing the benefits of artificial intelligence (AI) capabilities, which could otherwise enhance their business efficiency and predictability. This paper introduces a decentralized AI orchestration framework that prioritizes transparency and explainability, offering valuable insights to funders, such as banks, and aiding them in overcoming the challenges associated with assessing SMEs' financial credibility. By utilizing an orchestration technique involving symbolic reasoners, language models, and data-driven predictive tools, the framework empowers funders to make more informed decisions regarding cash flow prediction, finance rate optimization, and ecosystem risk assessment, ultimately facilitating improved access to pre-shipment trade finance for SMEs and enhancing overall supply chain operations.

**【译文】** 在贸易融资供应链中，数据来源分散、合同相互冲突、数据驻留要求各异，以及对多种人工智能（AI）模型的需求，这些因素交织造成的复杂性，使资源有限的中小企业（SMEs）难以借助人工智能能力所带来的益处——而这些能力本可提升其经营效率与可预测性。本文提出一个以透明性与可解释性为首要考量的去中心化 AI 编排框架，为银行等资金提供方提供有价值的洞见，帮助其克服评估中小企业财务可信度时面临的挑战。通过运用由符号推理器、语言模型与数据驱动的预测工具所构成的编排技术，该框架使资金提供方能够在现金流预测、融资利率优化与生态系统风险评估方面作出更明智的决策，最终促进中小企业更便利地获得装运前贸易融资，并提升整体供应链运营水平。

**关键词（Keywords）**：编排式人工智能（orchestrated AI）；去中心化数据（decentralized data）；中小企业贸易融资（SME trade financing）

---

## 1. 引言（Introduction）

**【原文】** Small and mid-sized enterprises (SMEs) are the lifeblood of the global economy, accounting for two-thirds of jobs worldwide and over 50% of global GDP Gherghina et al. (2020). Despite their importance, SMEs are often challenged in accessing working capital to fund their operations McGeever et al. (2020). This constraint can have a severe impact on their growth, expansion, and competitiveness. SMEs within the supply chain face an array of additional liquidity challenges due to difficulties in assessing their credit risk McGeever et al. (2020). Their typically limited financial history and the relative lack or immaturity of business metrics upon which to base their credit ratings make it hard for financial service providers to evaluate their creditworthiness and offer appropriate trade finance terms. These factors can lead to chronic under-serving of SMEs in trade finance, with around 50% of their financing requests being rejected DiCaprio et al. (2016). SMEs often have to rely on post-shipment financing, causing further inefficiencies and delays in their ongoing efforts to meet working capital requirements.

**【译文】** 中小企业（SMEs）是全球经济的命脉，占全球就业岗位的三分之二，贡献了全球 GDP 的 50% 以上（Gherghina et al. 2020）。尽管地位重要，中小企业在获取营运资金以支持其运营方面仍常常面临困难（McGeever et al. 2020）。这一约束会对其成长、扩张与竞争力产生严重影响。供应链中的中小企业由于信用风险评估困难，还面临一系列额外的流动性挑战（McGeever et al. 2020）。它们通常财务历史有限，作为信用评级基础的业务指标相对缺乏或不够成熟，这使金融服务提供方难以评估其信用状况并提供合适的贸易融资条件。这些因素可能导致中小企业在贸易融资中长期得不到充分服务，约 50% 的融资申请被拒绝（DiCaprio et al. 2016）。中小企业往往不得不依赖装运后融资，这在其持续满足营运资金需求的过程中造成进一步的效率低下与延误。

**【原文】** This paper advances the use of emerging AI and data technologies—in particular, alternative data sources and orchestrated AI models—to improve SME trade credit risk assessments. It is based upon the initial findings from a multi-year, federally funded, government pilot focused on the innovative use of artificial intelligence (AI) for strengthening supply chain resilience. It proposes a differentiated framework that innovates along three dimensions:

**【译文】** 本文推进新兴人工智能与数据技术的应用——特别是替代性数据源与编排式 AI 模型——以改进中小企业贸易信用风险评估。研究基于一项由联邦政府资助、历时多年、聚焦于创新性地运用人工智能（AI）强化供应链韧性的政府试点项目的初步发现。本文提出了一个差异化框架，其在三个维度上进行创新：

**【原文】** An orchestrated suite of AI-driven capabilities (including machine learning, machine reasoning, and knowledge graphs) to improve the accuracy, reliability, and compliance in the use of AI;

**【译文】** 一套经过编排的 AI 驱动能力组合（包括机器学习、机器推理与知识图谱），用以提升 AI 应用的准确性、可靠性与合规性；

**【原文】** A decentralized network of cross-industry data sets that are pre-approved, legally compliant, and designed to address an array of potential privacy and data harms;

**【译文】** 一个跨行业数据集的去中心化网络，这些数据集经过预先批准、符合法律规定，并旨在应对一系列潜在的隐私与数据危害；

**【原文】** Providing a text-based, natural language interface relying on a large language model (LLM) as a means of extending decision support capacities to frontline practitioners and relevant stakeholders.

**【译文】** 提供一个依托大语言模型（LLM）的文本式自然语言界面，以此将决策支持能力延伸至一线从业者与相关利益方。

**【原文】** Collectively, these AI-based technology innovations serve to address the chronic SME liquidity challenges to strengthen supply chain resilience. Along with increasing the flow of working capital to SMEs (via improved access to pre-shipment trade finance), this paper also provides new insights into how the principles of trustworthy AI governance and responsible public-private data collaboration can be implemented to ensure the outcomes are commercially sustainable, inclusive, and trustworthy.

**【译文】** 总体而言，这些基于 AI 的技术创新旨在应对中小企业长期存在的流动性挑战，从而强化供应链韧性。除了增加流向中小企业的营运资金（通过改善其获得装运前贸易融资的途径）之外，本文还就如何落实可信 AI 治理原则与负责任的公私数据协作提供了新的洞见，以确保成果具有商业可持续性、包容性与可信性。

**【原文】** As has been widely noted in the literature on public–private data collaboration, corporate data assets are widely under-utilized when it comes to their reuse for the common good. This paper provides a more holistic and applied understanding of how corporate data assets and orchestrated AI capacities can be integrated and used responsibly and legally to strengthen both supply chain resilience and the economic growth of SME suppliers within the global supply chain.

**【译文】** 正如公私数据协作相关文献所广泛指出的，企业数据资产在用于公共利益的再利用方面普遍未被充分利用。本文提供了更为整体且更具应用性的理解，说明企业数据资产与编排式 AI 能力如何能够以负责任且合法的方式加以整合与使用，从而同时强化供应链韧性以及全球供应链中中小供应商的经济增长。

**【原文】** The traditional linear supply chain model is depicted in Figure 1. It consists of buyers, SME suppliers, and logistic providers. The process begins when the buyer expresses interest in a product or service offered by SME sellers. The logistic provider plays a crucial role in delivering goods, managing logistics, and facilitating communication between the buyer and the SME seller. In this model, the SME's purchases of goods from manufacturers provide the funding necessary for the production of goods required to fulfill customer orders. This means that if the SME does not have sufficient working capital to deliver the items detailed in the invoice, they may fail to provide the products, which can lead to disruptions in the supply chain.

**【译文】** 传统的线性供应链模型如图 1 所示，由买方、中小供应商与物流服务商构成。流程始于买方对中小卖家所提供的产品或服务表达兴趣。物流服务商在货物交付、物流管理以及促进买方与中小卖家之间沟通方面发挥关键作用。在该模型中，中小企业从制造商处采购货物，为生产履行客户订单所需的商品提供必要资金。这意味着，如果中小企业没有足够的营运资金来交付发票中所列明的货物，就可能无法提供产品，从而导致供应链中断。

*（图 1：线性供应链模型——物流服务商连接中小供应商与买方。Figure 1. Linear supply chain model: logistics provider links SME suppliers to buyers.）*

**【原文】** To address these challenges, the authors propose a non-linear model of trade finance, depicted in Figure 2, where the logistics provider and funder jointly go to market in a reseller agreement with the logistics provider providing white-label pre-shipment trade finance to its SME suppliers. This model serves to help SMEs overcome their pre-shipment working capital challenges, strengthens the relationship between SMEs and logistics providers, and creates market expansion opportunities for financial service providers.

**【译文】** 为应对这些挑战，作者提出了一种非线性的贸易融资模型（见图 2）：物流服务商与资金提供方以转售协议的方式共同进入市场，由物流服务商向其中小供应商提供白标（white-label）装运前贸易融资。该模型有助于中小企业克服装运前营运资金困难，强化中小企业与物流服务商之间的关系，并为金融服务提供方创造市场拓展机会。

**【原文】** As shown in Figure 2, the proposed non-linear model of trade finance has a significant impact on the existing relationships between SMEs, logistics providers, and financial service providers within the supply chain. This model serves to address the pre-shipment working capital challenges of SMEs, strengthen the relationship between SMEs and logistics providers, and create market expansion opportunities for financial service providers. By providing white-label pre-shipment trade finance to SME suppliers, the logistics provider becomes a crucial player in facilitating the financial needs of SMEs. This not only strengthens the relationship between SMEs and logistics providers but also creates a new dimension in their collaboration, as the logistics provider takes on a role in providing financial support to SMEs. Furthermore, the model creates market expansion opportunities for financial service providers by enabling them to offer uniquely tailored solutions to address SME liquidity concerns. This improved understanding of SME creditworthiness allows banks to offer loans at more attractive rates, ultimately lowering the cost of capital for these companies.

**【译文】** 如图 2 所示，所提出的非线性贸易融资模型对供应链中中小企业、物流服务商与金融服务提供方之间的既有关系具有重大影响。该模型旨在解决中小企业的装运前营运资金困难，强化中小企业与物流服务商之间的关系，并为金融服务提供方创造市场拓展机会。通过向中小供应商提供白标装运前贸易融资，物流服务商成为满足中小企业金融需求的关键参与者。这不仅强化了中小企业与物流服务商之间的关系，还在双方协作中开辟了新的维度——物流服务商开始承担为中小企业提供金融支持的角色。此外，该模型使金融服务提供方能够提供独特定制的解决方案来应对中小企业的流动性关切，从而为其创造市场拓展机会。对中小企业信用状况的更深入理解，使银行能够以更具吸引力的利率提供贷款，最终降低这些企业的资本成本。

*（图 2：装运前贸易融资的资金流向。物流服务商作为白标转售方，转售为中小企业量身定制的装运前贸易融资产品。Figure 2. Pre-shipment trade finance money flows. The logistics provider acts as a white-label reseller of pre-shipment trade finance products tailored for SMEs.）*

**【原文】** Before going into the technical details of the proposed method, the authors present a brief review of existing solutions and developments in the literature that address similar problems.

**【译文】** 在深入所提方法的技术细节之前，作者先对文献中针对类似问题的现有解决方案与研究进展作一简要回顾。

### 1.1 相关工作（Related Work）

**【原文】** The financing issues of SMEs are a significant concern, often stemming from factors like a limited operating history, incomplete financial statements, and high levels of risk. This has prompted efforts to enhance their financing situation, including the development of financial markets and the construction of credit guarantee systems for SMEs. Studies by Chen et al. (2010) and Wong et al. (2016) explore these efforts, highlighting the role of government and policy in improving SME financing.

**【译文】** 中小企业的融资问题备受关注，其成因往往包括经营历史有限、财务报表不完整以及风险水平较高等。这促使各方努力改善其融资状况，包括发展金融市场和构建中小企业信用担保体系。Chen 等（2010）与 Wong 等（2016）对这些努力进行了探讨，强调了政府与政策在改善中小企业融资方面的作用。

**【原文】** Supply chain finance (SCF) emerges as a crucial solution in mitigating the credit risks associated with SMEs. The SCF solution, as explored by Martin and Hofmann (2017) and Song et al. (2018), emphasizes the reduction of information asymmetry in SMEs. It suggests focusing on business counterparts in the SCF solution, thereby enhancing the transparency and reliability of financial transactions within the supply chain.

**【译文】** 供应链金融（SCF）成为缓释中小企业相关信用风险的关键方案。Martin 和 Hofmann（2017）以及 Song 等（2018）所探讨的 SCF 方案强调降低中小企业的信息不对称，建议在 SCF 方案中聚焦于交易对手方，从而提升供应链内金融交易的透明度与可靠性。

**【原文】** Financial innovation also plays a pivotal role in addressing SME challenges. Li et al. (2016) introduces a credit default hybrid model for SME lending, demonstrating the potential of innovative financial solutions in enhancing SMEs' access to credit.

**【译文】** 金融创新在应对中小企业挑战方面同样发挥关键作用。Li 等（2016）提出了一种面向中小企业贷款的信用违约混合模型，展示了创新性金融解决方案在提升中小企业信贷可得性方面的潜力。

**【原文】** The importance of accurate credit scoring models for predicting small enterprise defaults is underscored in the work of Ciampi and Gordini (2009). Their research provides valuable insights into default prediction modeling for small enterprises, particularly in the context of Italian manufacturing firms.

**【译文】** Ciampi 和 Gordini（2009）的研究凸显了准确的信用评分模型对于预测小企业违约的重要性。他们的研究为小企业违约预测建模提供了有价值的洞见，尤其是在意大利制造企业的情境下。

**【原文】** Li et al. (2016) and Song and Zhang (2018) address the control of SMEs' credit risks. They propose overcoming the problem of information asymmetry through SCF solutions, which acquire complete transaction information and thereby reduce the information asymmetry of SMEs.

**【译文】** Li 等（2016）与 Song 和 Zhang（2018）探讨了中小企业信用风险的控制问题。他们提出通过 SCF 方案来克服信息不对称问题——这类方案获取完整的交易信息，从而降低中小企业的信息不对称程度。

**【原文】** Furthermore, the impact of digital advancements on SME financing is examined by Zulqurnain et al. (2018), who investigate whether supply chain finance improves SMEs' performance and the role of trade digitization in this process.

**【译文】** 此外，Zulqurnain 等（2018）考察了数字化进步对中小企业融资的影响，研究供应链金融是否改善中小企业绩效，以及贸易数字化在这一过程中的作用。

**【原文】** While these works collectively provide a solid foundation for understanding and addressing the challenges faced by SMEs, they are not without limitations. The primary weakness lies in the generalizability of the findings, as many of the studies are context-specific and may not apply universally across different regions or industries. Additionally, while financial innovation and SCF solutions offer promising avenues for mitigating SME challenges, they require sophisticated technological infrastructure and a high level of financial literacy, which may not be readily available in all SMEs. The reliance on complex models and methods also raises concerns about the interpretability and practical applicability of these solutions in real-world scenarios. Hence, while these studies contribute significantly to the literature, their application needs to be considered within the specific context of each SME's operating environment.

**【译文】** 尽管这些研究共同为理解和应对中小企业面临的挑战奠定了坚实基础，但它们并非没有局限。其主要弱点在于研究结论的可推广性：许多研究具有情境特异性，可能无法普遍适用于不同地区或行业。此外，虽然金融创新与 SCF 方案为缓解中小企业困境提供了有前景的路径，但它们需要复杂的技术基础设施与较高的金融素养，而这些并非所有中小企业都能轻易具备。对复杂模型与方法的依赖也引发了对其在真实场景中可解释性与实际适用性的担忧。因此，尽管这些研究对文献贡献显著，其应用仍需结合每个中小企业具体经营环境加以考量。

**【原文】** In this paper, from a technical perspective, the authors propose a reference architecture for integrating machine learning and reasoning methods with access to decentralized data assets. By enabling business practitioners with the ability to holistically understand complex challenges and make decisions using advanced computational models (informed by a diverse array of data sets in a comprehensive and interconnected manner), the paper demonstrates how this approach can serve to strengthen the resilience of global supply chains. While there are other AI-enabled solutions to enhance SME trade financing introduced in the literature, to the best of our current knowledge, there is no implemented solution that fully aligns with the proposed idea. For instance, let us refer to the concept of ICC TradeFlow, which was introduced by the International Chamber of Commerce (ICC) (International Chamber of Commerce (2019)) and aims to digitize trade finance processes for SMEs using AI and blockchain technology, focusing on enhancing transparency, reducing transaction times and costs, and improving access to finance. In comparison, the proposed model's focus is an orchestrated AI and decentralized data approach for SME trade financing. Both initiatives prioritize improved efficiency and access to finance for SMEs through technology, but the proposed approach emphasizes AI orchestration and data decentralization. This difference highlights various pathways to innovating in trade finance using AI and other technologies.

**【译文】** 在本文中，作者从技术视角提出了一种参考架构，将机器学习与推理方法同对去中心化数据资产的访问相结合。通过使业务从业者能够整体性地理解复杂挑战，并运用先进的计算模型（以全面且互联的方式获得多样化数据集的信息支持）作出决策，本文展示了该方法如何有助于强化全球供应链韧性。尽管文献中已有其他赋能 AI 的中小企业贸易融资解决方案，但据作者目前所知，尚不存在与本文所提理念完全一致的已实现方案。例如，国际商会（ICC）提出的 ICC TradeFlow 概念（International Chamber of Commerce 2019），旨在利用 AI 与区块链技术实现中小企业贸易融资流程的数字化，重点在于提升透明度、缩短交易时间与降低成本、改善融资可得性。与之相比，本文模型的侧重点在于面向中小企业贸易融资的编排式 AI 与去中心化数据方法。两项倡议都优先考虑通过技术提升中小企业的效率与融资可得性，但本文方法强调 AI 编排与数据去中心化。这一差异凸显了运用 AI 及其他技术在贸易融资领域创新的多种路径。

### 1.2 本文结构（Paper Outline）

**【原文】** In the next section, an overview of the architecture is presented, with a focus on its technical details and the orchestrated layers of AI models. In Section 3, through a use case (currently being piloted using actual and synthetic data sets), the authors illustrate how these layers communicate effectively. In Section 4, they further explore the additional features of the proposed methods, focusing on their support for data decentralization, scalability, and adaptability in communication with various SME users. The paper also covers various applications and the impact of the proposed model, followed by the conclusion, future work, and potential developments.

**【译文】** 下一节将概述该架构，重点介绍其技术细节与 AI 模型的编排层次。第 3 节通过一个用例（目前正使用真实与合成数据集进行试点），说明这些层次如何有效沟通。第 4 节进一步探讨所提方法的附加特性，重点是其对数据去中心化、可扩展性以及与各类中小企业用户沟通之适应性的支持。本文还涵盖了所提模型的各种应用与影响，最后给出结论、未来工作与潜在发展方向。

---

## 2. AI 驱动的供应链解决方案：材料与方法（AI-Driven Supply Chain Solution: Materials and Methods）

**【原文】** Figure 3 provides an overview of the proposed architecture for the SME pre-shipment trade finance coordinator. At the application layer, the architecture consists of two primary components: the interface layer (in white) and the AI layer (composed of sub-layers shown in green, blue, and red). Additionally, the system involves various roles, such as the funder, buyer, and SME supplier, all interacting with the system. In this section, an in-depth explanation of the proposed orchestrated AI model is provided, articulating both the materials and methodology involved.

**【译文】** 图 3 概述了本文提出的中小企业装运前贸易融资协调器架构。在应用层，该架构由两个主要组件构成：界面层（图中白色部分）与 AI 层（由绿色、蓝色和红色所示子层组成）。此外，系统涉及资金提供方、买方、中小供应商等多种角色，它们都与系统进行交互。本节对提出的编排式 AI 模型进行深入阐释，同时说明所涉及的材料与方法。

### 2.1 材料（Materials）

**【原文】** In the following, the authors outline the data, tools, and configurations that are integral to the proposed model, providing a comprehensive overview of the key elements and their roles within the framework.

**【译文】** 下文概述所提模型不可或缺的数据、工具与配置，全面介绍关键要素及其在框架中的作用。

#### 2.1.1 数据（Data）

**【原文】** The model's architecture integrates transactional data from various business segments like logistics, banking, and supply. Logistic providers contribute data including shipment details, invoices, customer profiles, and metadata that reflects financial behaviors such as payment delays and transaction values. This mix of static (customer information, location) and dynamic (time-stamped invoice resolutions) data provides a thorough view of customer interactions. Financial institutions (e.g., banks) add depth with transaction records, deposit and withdrawal timestamps, loan histories, and adherence to banking policies.

**【译文】** 该模型架构整合了来自物流、银行与供应等多个业务板块的交易数据。物流服务商提供的数据包括货运明细、发票、客户画像，以及反映支付延迟、交易金额等财务行为的元数据。这种静态数据（客户信息、位置）与动态数据（带时间戳的发票处理记录）的混合，提供了对客户交互的全面视图。金融机构（如银行）则以交易记录、存取款时间戳、贷款历史以及对银行政策的遵循情况来增加数据深度。

**【原文】** It is worth mentioning that to implement the proposed model, the authors advocate for the use of distributed and cross-domain data sources, providing authorized access to an orchestrated suite of AI algorithms specifically designed to analyze and interpret domain-specific data. As depicted in the figure, the API-based data transport architecture enables the transfer of insights (via predefined queries) across institutions and borders but the raw data do not move across institutional or geographic boundaries. This ensures a decentralized approach that eliminates the requirement to centralize all data and reduces instances of data transfer, potentially easing security and privacy concerns. Section 4 goes into the details of data decentralization, covering its distributed nature, improved security, scalability, and efficiency.

**【译文】** 值得提及的是，为实施所提模型，作者主张采用分布式、跨领域的数据源，为专门设计用于分析和解释领域特定数据的编排式 AI 算法套件提供经授权的访问。如图所示，基于 API 的数据传输架构使洞见（通过预定义查询）能够跨机构、跨境传输，但原始数据并不跨越机构或地理边界。这确保了去中心化的方式，消除了将所有数据集中化的要求，并减少了数据传输的情形，从而可能缓解安全与隐私方面的顾虑。第 4 节将详述数据去中心化，涵盖其分布式特性、安全性提升、可扩展性与效率。

*（图 3：面向中小企业装运前融资的供应链架构。界面层由经过微调的语言模型驱动，连接用户层与 AI 层；AI 层整合机器学习（红色）与机器推理模型（蓝色与绿色），全部经过编排，以更新和处理领域知识图谱的内容，实现无缝沟通与有效决策。Figure 3. Proposed supply chain architecture with pre-shipment financing for SMEs ...）*

#### 2.1.2 RDF 中的知识图谱（Knowledge Graphs in RDF）

**【原文】** Apart from data, each business sector contributes unique rules and constraints, reflecting policies or data-derived patterns. These rules, embodying contextual knowledge, define concepts and their relationships. The model, as illustrated in Figure 3, incorporates this knowledge, represented in knowledge graphs with machine-readable content. This inclusion makes the model reasoning-ready, enhancing reliability and the output quality by integrating implicit knowledge. For constructing these graphs, the authors employed the resource description framework (RDF), ensuring a structured and formal representation of the knowledge W3C (2004). RDF is an ontology standard language with the triple format: <'subject', 'predicate', 'object'>, where the 'subject' and 'object' represent two nodes that are linked together via an edge (or property) represented by the 'predicate'. Using RDF as a graph data model, the authors formally define the semantics associated with a specific context W3C (2004).

**【译文】** 除数据之外，各业务部门还贡献独特的规则与约束，反映政策或数据中提取的模式。这些体现情境知识的规则定义了概念及其关系。如图 3 所示，模型纳入了这些知识，以机器可读内容的知识图谱加以表示。这种纳入使模型具备推理就绪性，通过整合隐性知识提升可靠性与输出质量。为构建这些图谱，作者采用资源描述框架（RDF），确保知识得到结构化、形式化的表示（W3C 2004）。RDF 是一种本体标准语言，采用三元组格式：<"主语"，"谓语"，"宾语">，其中"主语"与"宾语"表示两个节点，二者通过由"谓语"表示的边（或属性）相连。以 RDF 作为图数据模型，作者形式化地定义了与特定情境相关的语义（W3C 2004）。

#### 2.1.3 界面层与语言模型（The Interface Layer and Language Models）

**【原文】** The interface layer of the proposed architecture (see Figure 3) is built upon a large language model (LLM) acting as a bridge between the user(s) of the system and its AI layer. LLMs are pre-trained on extensive corpora, enabling them to understand and generate human-like text. These models can then be fine-tuned with more specific data sets representing tasks or domain-specific concepts for various language-related purposes, enhancing their accuracy and applicability in targeted scenarios Zhang et al. (2022). This process helps the model adapt to the nuances and patterns of the target task, improving its performance and relevance in that particular context.

**【译文】** 所提架构的界面层（见图 3）建立在一个大语言模型（LLM）之上，该模型充当系统用户与其 AI 层之间的桥梁。LLM 在规模庞大的语料上经过预训练，能够理解并生成类人文本。随后，可针对各类语言相关用途，用代表具体任务或领域特定概念的更专门数据集对这些模型进行微调，从而提升其在目标场景中的准确性与适用性（Zhang et al. 2022）。这一过程有助于模型适应目标任务的细微差别与模式，改善其在该特定情境下的表现与相关性。

**【原文】** In this work, the authors used a collection of queries that accommodate the specific needs and roles of various users involved in the ecosystem of actors providing pre-shipment trade finance offerings for SMEs. During the fine-tuning process, the LLM is trained to convert SME supplier trade finance-related queries in natural language (NL) into formal language (FL), such as RDF, which can be readily understood by the AI layer. For instance, consider a user on the funder side (e.g., a banker) posing the following natural language query to the system:

**【译文】** 在本研究中，作者使用了一组查询集合，以适应为中小企业提供装运前贸易融资的各类参与方生态中不同用户的具体需求与角色。在微调过程中，LLM 被训练将中小供应商贸易融资相关的自然语言（NL）查询转换为形式语言（FL），如 RDF，以便 AI 层能够直接理解。例如，假设资金提供方一侧的用户（如银行人员）向系统提出如下自然语言查询：

**【原文】** Query: "A custom tailoring store (ID #124) has submitted a loan application for $3,000 intended to purchase handmade fabric from a local merchant. The material is to be used specifically for the items detailed in invoice number 50. Please advise on the available options for lending the loan."

**【译文】** 查询："一家定制裁缝店（ID #124）提交了一笔 3,000 美元的贷款申请，拟向当地商户购买手工面料。该面料专门用于第 50 号发票所列明的货品。请就这笔贷款的可用方案提供建议。"

**【原文】** As explained in the following, once the LLM undergoes fine-tuning, it becomes capable of translating natural language queries into relevant RDF triples as follows:

**【译文】** 如下文所述，LLM 经过微调后，能够将自然语言查询转换为如下相关的 RDF 三元组：

```
<sc:loan_request rdf:type sc:Loan>
<sc:loan_request sc:lentTo "supplier124">
<sc:loan_request sc:invoiceID "invoice_50">
<sc:loan_request sc:hasAmount "3000.0"^^xsd:decimal>
```

**【原文】** These triples are also represented within the knowledge graph Hogan et al. (2021) as nodes and relations (highlighted in red) depicted in Figure 4. The requested loan is defined as an instance of the class Loan (defined in the knowledge graph of the bank). The fine-tuned LLM can map the requested fabric to existing companies with the SME suppliers identified in the system with an identifier "supplier124".

**【译文】** 这些三元组同样以图 4 所示的节点与关系（红色高亮）形式表示在知识图谱之中（Hogan et al. 2021）。所申请的贷款被定义为类 Loan 的一个实例（该类定义于银行的知识图谱中）。经过微调的 LLM 能够将所申请购买的面料映射到系统中以标识符 "supplier124" 标记的中小供应商企业。

**【原文】** Determining the appropriate data set size for fine-tuning, which includes labeled samples of requests paired with their corresponding RDF triples, necessitates an iterative trial-and-error process. In the specific scenario, the authors utilized the GPT-3 Davinci family Brown et al. (2020) and worked with a data set comprising 35 labeled instances. This data set encompassed various query types that could potentially be issued by diverse users with varying roles and interests within the system.

**【译文】** 确定用于微调的适当数据集规模（包含将请求与其对应 RDF 三元组配对的有标注样本）需要一个迭代式的试错过程。在具体场景中，作者使用了 GPT-3 Davinci 系列模型（Brown et al. 2020），并采用了包含 35 个有标注实例的数据集。该数据集涵盖了系统中不同角色与利益诉求的各类用户可能提出的多种查询类型。

**【原文】** Building upon the generated RDF triples, the AI layer, as showcased in the forthcoming sections, deduces responses that seamlessly align with the content of the knowledge graphs and patterns present in the data. These responses will also be in RDF format. To make the response comprehensive for the end user, the interface layer will also be utilized for mapping the RDF into relevant and understandable natural language for the user. The following is an example of the output generated by the LLM given the inferred results from the AI layer:

**【译文】** 在生成的 RDF 三元组基础之上，AI 层（如后续章节所示）推导出与知识图谱内容及数据中存在的模式无缝契合的响应，这些响应同样采用 RDF 格式。为使响应便于最终用户全面理解，界面层还将用于将 RDF 映射为用户可理解的相关自然语言。以下是给定 AI 层推理结果后由 LLM 生成的输出示例：

**【原文】** Generated Response: "Due to the historical data of the logistic provider in paying back the SME supplier124 during the last two years, we offer the following loan details: Loan amount: $3000; Duration: 3 months; Interest rate: 9% per annum. Using a loan repayment calculator, we can determine the monthly payment amount: Monthly payment: The borrower would be expected to make monthly payments of $1015.04 for 3 months to repay the loan. It's worth noting that the total amount of interest would be $45.11."

**【译文】** 生成的响应："基于物流服务商过去两年向中小供应商 supplier124 还款的历史数据，我们提供如下贷款方案：贷款金额：3,000 美元；期限：3 个月；年利率：9%。使用贷款还款计算器，可确定月供金额：月供——借款人需在 3 个月内每月支付 1,015.04 美元以偿还贷款。值得注意的是，利息总额为 45.11 美元。"

**【原文】** The following section focuses on the methodology enabling the AI layer, coupled with a fine-tuned language model, to deduce a response to the user query presented in RDF format.

**【译文】** 下一节将聚焦于使 AI 层与经过微调的语言模型相配合、以 RDF 格式推导出对用户查询之响应的方法论。

*（图 4：运行中的 AI 编排——由不同 AI 模型产生的 RDF 三元组无缝整合进知识图谱。Figure 4. AI orchestration in action ...）*

### 2.2 方法（Method）

**【原文】** As Figure 3 depicts, the methodology in the development of an orchestrated AI solution relies on a neuro-symbolic approach Hitzler et al. (2022) composed of a fusion of data-driven machine learning techniques denoted by the red layer in conjunction with knowledge-driven models represented by the blue and green layers. Progressing from the right side, nearest to the raw data, the red layer encompasses ongoing learning processes that continuously receive data from various sources and update the models' parameters to ensure their relevance and accuracy. In contrast, the blue layer selects the best-performing model, trained with the highest level of accuracy thus far, and integrates it with additional domain knowledge from different parties, including funders, logistic providers, etc.

**【译文】** 如图 3 所示，编排式 AI 解决方案的开发方法依托于神经符号方法（Hitzler et al. 2022），它将数据驱动的机器学习技术（由红色层表示）与知识驱动的模型（由蓝色层与绿色层表示）相融合。从最靠近原始数据的右侧开始，红色层包含持续进行的学习过程，不断接收来自各类来源的数据并更新模型参数，以确保其相关性与准确性。相比之下，蓝色层选择迄今训练精度最高的最佳表现模型，并将其与来自不同参与方（包括资金提供方、物流服务商等）的额外领域知识相整合。

**【原文】** In the proposed neuro-symbolic architecture that integrates learning and reasoning models, the process begins with the learning phase, where different AI models are trained to understand and interpret data. Once the models are trained, a reasoning phase is applied. This reasoning phase is crucial as it validates the soundness and consistency of the generated and predicted responses. By combining these two aspects—learning from data and applying logical reasoning—the system ensures that the responses are not only based on learned patterns but also adhere to a logical framework, leading to more accurate and reliable outcomes.

**【译文】** 在所提出的整合学习与推理模型的神经符号架构中，流程始于学习阶段，即训练不同的 AI 模型来理解和解释数据。模型训练完成后，再施加推理阶段。该推理阶段至关重要，因为它验证所生成与预测之响应的合理性与一致性。通过结合这两个方面——从数据中学习与应用逻辑推理——系统确保响应不仅基于学到的模式，而且遵循逻辑框架，从而产生更准确、更可靠的结果。

**【原文】** In the following sections, the authors explain how different modules in different layers of AI, as shown in Figure 3, result in pieces of reasoning-ready knowledge.

**【译文】** 在以下各节中，作者解释图 3 所示 AI 不同层次中的各个模块如何生成可供推理使用的知识片段。

### 2.3 学习（Learning）

**【原文】** The details of three iterative and data-driven learning processes are discussed in the following. These processes continually refine the outputs of the proposed model by integrating data from various sources.

**【译文】** 下文讨论三个迭代式、数据驱动的学习过程的细节。这些过程通过整合来自各类来源的数据，持续改进所提模型的输出。

#### 2.3.1 现金流模型训练（Cash Flow Model Training）

**【原文】** Cash flow model training as a machine learning process involves the utilization of historical financial data to find patterns and develop a predictive model that assesses and forecasts cash flows for different purposes, including both the creation of tailored financing products for a multi-national logistics provider and the evaluation of pre-shipment financing for SMEs. In the proposed pre-shipment finance model, an array of potential funders can provide financing to the suppliers. This prediction will serve as a fundamental factor in determining the logistic provider's financial viability and reliability for the lending decision. Cash flow prediction typically entails the analysis of sequential data over time. Therefore, it is crucial to have a time-series data set that incorporates time series linked to the cash flow values. The data should cover a sufficient time frame to capture different economic conditions and business cycles reflected in the deposit and withdrawal transactions Weytjens et al. (2021). Furthermore, the accuracy of the cash flow prediction process can be further enhanced by incorporating other features. The inclusion of these features depends on the availability of data and may encompass external economic indicators such as inflation rates or industry-specific data.

**【译文】** 现金流模型训练作为一项机器学习过程，涉及利用历史财务数据发现模式并开发预测模型，以针对不同目的评估和预测现金流，既包括为跨国物流服务商设计定制化融资产品，也包括评估面向中小企业的装运前融资。在所提出的装运前融资模型中，一系列潜在资金提供方可以为供应商提供融资。该预测将作为决定性因素，用于判定物流服务商在贷款决策中的财务可行性与可靠性。现金流预测通常需要对随时间变化的序列数据进行分析，因此，拥有一个将时间序列与现金流数值相关联的时间序列数据集至关重要。数据应覆盖足够长的时间跨度，以捕捉存取款交易中所反映的不同经济状况与商业周期（Weytjens et al. 2021）。此外，引入其他特征可进一步提升现金流预测过程的准确性；这些特征是否纳入取决于数据可得性，可能包括通货膨胀率等外部经济指标或行业特定数据。

**【原文】** Depending on the quality and quantity of the available time-series transactional data, the selection of machine learning methods for cash flow prediction may vary Dadteev et al. (2020). Ensemble methods like XGBoost are particularly suitable when dealing with intricate relationships and feature selection requirements Xie and Zhang (2021). These algorithms excel at capturing complex patterns and providing accurate predictions. On the other hand, recurrent neural networks (RNN), specifically LSTM (long short-term memory), are recommended when there is a sufficient amount of data with temporal dependencies, making them valuable for short-term cash flow prediction tasks. LSTM networks can effectively capture sequential patterns and offer good predictive performance in such scenarios Weytjens et al. (2021).

**【译文】** 现金流预测中机器学习方法的选择，可能因可用时间序列交易数据的质量与数量而异（Dadteev et al. 2020）。当处理错综复杂的关系与特征选择需求时，XGBoost 等集成方法尤为适用（Xie and Zhang 2021），这类算法擅长捕捉复杂模式并提供准确预测。另一方面，当存在足量具有时间依赖性的数据时，推荐使用循环神经网络（RNN），特别是 LSTM（长短期记忆网络），这使其在短期现金流预测任务中颇具价值。LSTM 网络能够有效捕捉序列模式，在此类场景中具有良好的预测表现（Weytjens et al. 2021）。

#### 2.3.2 贷款政策模型训练（Loan Policy Model Training）

**【原文】** Loan policy model training as a machine learning process involves leveraging historical loan data to develop a predictive model that aids in identifying various parameters crucial for making decisions about loans. By analyzing a range of factors such as borrower characteristics, credit history, income, and loan purpose, this model can provide insights into the optimal loan terms, interest rates, and loan duration for individual applicants Bellotti et al. (2021). Based on the available data, different ML methods can be applied, ranging from logistic regression to neural networks. By leveraging the historical loan data and the profile of a specific borrower, these models can provide insights and predictions related to key loan features, used in informed decision-making processes Aslam et al. (2019).

**【译文】** 贷款政策模型训练作为一项机器学习过程，涉及利用历史贷款数据开发预测模型，以帮助识别对贷款决策至关重要的各项参数。通过分析借款人特征、信用历史、收入与贷款用途等一系列因素，该模型能够就单个申请人的最优贷款条件、利率与贷款期限提供洞见（Bellotti et al. 2021）。基于可用数据，可应用从逻辑回归到神经网络等不同的机器学习方法。借助历史贷款数据与特定借款人的画像，这些模型能够就关键贷款特征提供洞见与预测，用于知情决策过程（Aslam et al. 2019）。

#### 2.3.3 财务行为建模（Financial Behavior Modeling）

**【原文】** Financial behavior modeling in the context of SMEs involves using data-driven methods to extract rules and relationships from payment data across various invoices. Like the previous processes, this process is also designed to result in an RDF triple representing the extracted relations and patterns from the data. These relationships allow both the logistics provider and funder to gain valuable insights into the timeliness of payments from both buyers and sellers. By analyzing this information, the company can assess the performance and reliability of the different parties involved in the provision of services, thereby making informed decisions and improving their overall operations. To generate such models, several types of data are required:

**【译文】** 中小企业情境下的财务行为建模，涉及运用数据驱动方法从各类发票的支付数据中提取规则与关系。与前两个过程一样，该过程同样旨在产出 RDF 三元组，以表示从数据中提取的关系与模式。这些关系使物流服务商与资金提供方都能就买方与卖方付款的及时性获得有价值的洞见。通过分析这些信息，企业能够评估参与服务提供的各方的表现与可靠性，从而作出知情决策并改善整体运营。为生成此类模型，需要以下几类数据：

**【原文】** (I) First, the company needs information on invoices, including details such as the issue date and the due date of invoices. These data provide the basis for understanding the payment behavior of buyers and sellers; (II) additionally, data on actual payment dates, whether payments were made on time or delayed, and the reasons for any delays are crucial in building an accurate model; (III) furthermore, to create comprehensive financial behavior models, it is beneficial to incorporate additional data such as the buyer's or seller's profiles, their industry, size, and historical payment patterns; (IV) internal data on the logistics provider's financial health, including cash flow statements and profitability metrics, can also be useful in assessing the impact of delayed payments on the company's overall operations.

**【译文】** （I）首先，企业需要发票信息，包括发票开具日期与到期日等细节，这些数据为理解买卖双方的支付行为提供了基础；（II）此外，实际付款日期、付款是否按时或延迟以及延迟原因等数据，对于构建准确模型至关重要；（III）再者，为构建全面的财务行为模型，纳入买卖双方画像、所属行业、规模与历史支付模式等额外数据颇为有益；（IV）物流服务商财务健康状况的内部数据（包括现金流量表与盈利能力指标）也有助于评估延迟付款对公司整体运营的影响。

**【原文】** Within the company's data structure, invoices can be traced using an interconnected system. The structure captures information about suppliers, orders, invoices, and payments. The status of an invoice, such as pending, paid, or overdue, indicates its progress. Additionally, cross-referencing the invoice with payment records allows for determining if a payment has been made or if there is a delay. This data structure enables efficient tracking of invoices, providing the logistics provider company with insights into payment statuses, identification of overdue invoices, and transparency in their financial operations.

**【译文】** 在企业的数据结构中，发票可通过一个互联系统进行追溯。该结构捕捉供应商、订单、发票与付款的信息。发票的状态（如待处理、已支付或逾期）反映其进展。此外，将发票与付款记录交叉比对，可判定付款是否已完成或存在延迟。这一数据结构实现了对发票的高效跟踪，为物流服务商企业提供了关于付款状态的洞见、逾期发票的识别以及财务运营的透明度。

**【原文】** To extract a knowledge graph from data, various data-driven methods are available, including graph neural networks (GNNs) Bastos et al. (2021), capturing complex relations and dependencies within data features, and association rule mining Telikani et al. (2020), focusing on identifying frequent itemsets and generating rules based on item co-occurrence. The choice between GNNs and association rule mining in generating financial behavior knowledge graphs depends on the quantity and content of the available data and the desired level of detail. Here are examples of RDF triples that the financial behavior model trained on the provided data structure could result in:

**【译文】** 从数据中提取知识图谱有多种数据驱动方法可用，包括图神经网络（GNN，Bastos et al. 2021），用于捕捉数据特征中的复杂关系与依赖；以及关联规则挖掘（Telikani et al. 2020），聚焦于识别频繁项集并基于项共现生成规则。在生成财务行为知识图谱时，选择 GNN 还是关联规则挖掘，取决于可用数据的数量与内容以及所需的细节程度。以下是基于上述数据结构训练的财务行为模型可能产出的 RDF 三元组示例：

```
<sc:supplier_123 sc:hasDelayedPaymentRate "HighRate">
<sc:invoice40 sc:fromSupplier sc:supplier_123>
<sc:invoice40 sc:hasStatus "Overdue">
<sc:buyer90 sc:hasPaymentHistory sc:PromptPayments>
<sc:payment80 sc:forInvoice sc:invoice40>
<sc:payment80 sc:hasStatus sc:Delayed>
<sc:logistics_provider sc:hasCashFlowIssue sc:HighDelayedPaymentRate>
```

### 2.4 推理（Reasoning）

**【原文】** The outputs from various trained models extend and update the contents of relevant knowledge graphs, which encompass both domain knowledge and expert insights. These knowledge graphs are designed to support reasoning, enabling the application of inference to deduce implicit information and apply constraints as specified by domain experts. In this manner, data-driven results are seamlessly integrated with domain knowledge, facilitating the achievement of AI model orchestration.

**【译文】** 各训练模型的输出扩展并更新相关的内容知识图谱，这些图谱既包含领域知识也包含专家洞见。知识图谱被设计为支持推理，使推断得以应用，从而推导出隐含信息并施加领域专家所规定的约束。通过这种方式，数据驱动的结果与领域知识无缝整合，促进 AI 模型编排的实现。

#### 风险度量与融资利率优化（Risk Measurement and Finance Rate Optimization）

**【原文】** The blue layer in Figure 3 represents the integration of the aforementioned modules. It combines the cash flow prediction model, loan policy model, and financial behavior models to enable the funder (bank) to enhance its risk measurement capabilities and make more informed decisions regarding loan approval, interest rates, and loan terms. The orchestration task of the blue layer involves not only the integration of the individual modules but also the incorporation of domain knowledge and machine reasoning. By involving general knowledge about loans, this integration process becomes more comprehensive. Domain knowledge can be infused into the orchestration process by incorporating expert rules or heuristics based on industry standards, regulatory guidelines, responsible AI principles, and best practices in lending.

**【译文】** 图 3 中的蓝色层代表上述各模块的整合。它结合现金流预测模型、贷款政策模型与财务行为模型，使资金提供方（银行）能够增强其风险度量能力，并就贷款审批、利率与贷款条件作出更为知情的决策。蓝色层的编排任务不仅涉及单个模块的整合，还包括领域知识与机器推理的引入。通过纳入关于贷款的一般性知识，这一整合过程变得更加全面。领域知识可通过纳入基于行业标准、监管指引、负责任 AI 原则以及贷款最佳实践的专家规则或启发式方法，注入编排过程。

**【原文】** The reasoning process acts as a layer of validation, checking the consistency and correctness of the RDFs generated by the LLM. It involves a semantic analysis to verify that the RDF structures accurately reflect the intended meaning of the natural language input. This process helps in identifying and rectifying potential errors or inconsistencies in the RDF data, ensuring that the final output not only adheres to the RDF format but also faithfully represents the original natural language content in a structured and logical manner. Thus, the combination of LLMs for translation and reasoning for validation and correction forms a comprehensive approach to maintaining the integrity and security of the RDF data throughout the translation process.

**【译文】** 推理过程充当一层验证，检查 LLM 所生成 RDF 的一致性与正确性。它包含语义分析，以核实 RDF 结构是否准确反映自然语言输入的预期含义。该过程有助于识别并纠正 RDF 数据中的潜在错误或不一致，确保最终输出不仅遵循 RDF 格式，而且以结构化、合乎逻辑的方式忠实表达原始自然语言内容。因此，以 LLM 负责转换、以推理负责验证与纠正，二者相结合构成了一种综合方法，在整个转换过程中维护 RDF 数据的完整性与安全性。

**【原文】** The reasoner, in particular, is associated with domain knowledge. Since the primary task of the reasoner is to validate the generated or predicted responses by data-driven models and ensure they are aligned with these rules, it means that any updates to the rules will lead to a corresponding update in the knowledge base. Consequently, the reasoner is influenced immediately. This approach ensures that the AI models remain relevant and accurate, adapting swiftly to changes in regulatory guidelines or shifts in the economic environment. More specifically, the reasoning-ready pipeline in the proposed model allows the system to be legally compliant, and to consider specific loan-related factors that may not be explicitly captured by the data-driven models. For example, knowledge about loan-to-value ratios, debt-to-income ratios, or specific industry risk factors that are represented in the funder's domain knowledge graph can be integrated into the decision-making process.

**【译文】** 推理器尤其与领域知识相关联。由于推理器的主要任务是验证数据驱动模型所生成或预测的响应，并确保其与这些规则相一致，这意味着规则的任何更新都会导致知识库的相应更新，推理器因而会立即受到影响。该方法确保 AI 模型保持相关性与准确性，能够迅速适应监管指引的变化或经济环境的转变。更具体地说，所提模型中推理就绪的流程使系统能够合法合规，并考虑数据驱动模型可能无法明确捕捉的特定贷款相关因素。例如，资金提供方领域知识图谱中所表示的贷款价值比（LTV）、债务收入比或特定行业风险因素等知识，均可整合进决策过程。

---
## 3. 概念验证（Proof of Concept）

**【原文】** At the current stage of this research project, the authors are facing challenges in obtaining real-world data from various business sectors. Despite their interest, these sectors have not yet been able to fully provide their data, owing to a range of limitations. Therefore, the results presented in this manuscript are not based on a broad spectrum of real-world data. Instead, they are designed to illustrate the capabilities and potential uses of the proposed neuro-symbolic-based framework.

**【译文】** 在本研究项目的当前阶段，作者在获取来自各业务领域的真实数据方面面临挑战。尽管这些领域抱有合作意愿，但受一系列限制，它们尚未能充分提供数据。因此，本文所呈现的结果并非基于广泛丰富的真实数据，而是旨在说明所提出的基于神经符号的框架之能力与潜在用途。

**【原文】** The following scenario demonstrates the seamless integration of data-driven learning models with knowledge domain content. This integration generates a valuable input for the reasoner, allowing it to make inferences that assist funders in their decision-making processes. By combining insights from both data-driven models and domain-specific knowledge, the system provides valuable clues that enhance the funder's ability to make informed and well-founded decisions.

**【译文】** 以下场景展示了数据驱动学习模型与知识领域内容的无缝整合。这种整合为推理器生成有价值的输入，使其能够进行推断，从而协助资金提供方开展决策。通过结合来自数据驱动模型与领域特定知识两方面的洞见，系统提供了有价值的线索，增强资金提供方作出知情且有依据决策的能力。

**【原文】** Figure 4 illustrates the seamless integration of outputs from different modules in Figure 3, preparing them for reasoning. To make the outputs of data-driven modules reasoning-ready, the authors represent them as resource description framework (RDF) triples, which populate knowledge graphs specific to different sectors (e.g., domain knowledge graphs of the funder, the logistic provider, etc.).

**【译文】** 图 4 展示了图 3 中不同模块输出的无缝整合，并将其准备用于推理。为使数据驱动模块的输出达到推理就绪状态，作者将其表示为资源描述框架（RDF）三元组，用以填充针对不同部门的知识图谱（如资金提供方、物流服务商等的领域知识图谱）。

**【原文】** This approach enables the integration of diverse content, fosters reasoning on integrated knowledge graphs, and yields more context-aware and coherent outputs. By leveraging RDF representation and reasoning, the system can make informed and well-contextualized decisions for loan requests, considering the expertise and insights from multiple sectors. The colors in Figure 4 indicate where the content of the integrated graph is taken from. The funder knowledge graph contains experts' general information, such as general risk rules about loans, their thresholds, and constraints (shown in green). For instance, there is a risk rule defined in the funder's knowledge graph depicted in Figure 4. According to this rule, a loan is at high risk if its loan-to-value ratio exceeds 80%:

**【译文】** 该方法实现了多样化内容的整合，促进了基于整合知识图谱的推理，并产生更具情境感知性与连贯性的输出。借助 RDF 表示与推理，系统能够综合考虑来自多个部门的专业知识与洞见，就贷款请求作出知情且充分结合情境的决策。图 4 中的颜色标示了整合图谱中内容的来源。资金提供方知识图谱包含专家的一般性信息，例如关于贷款的一般风险规则、其阈值与约束条件（以绿色显示）。例如，图 4 所示资金提供方知识图谱中定义了一条风险规则：若某笔贷款的贷款价值比超过 80%，则该贷款属于高风险：

```
<sc:LoantoValueRatioRule rdf:type sc:RiskRule>
<sc:LoantoValueRatioRule sc:hasPremise sc:LoanToValueRatioThreshold>
<sc:LoantoValueRatioRule sc:hasConclusion "HighRisk">
<sc:LoanToValueRatioThreshold sc:hasValue "80.0"^^xsd:decimal>
```

**【原文】** The following is an excerpt from RDF triples (also shown in purple in Figure 4) translated from what the cash flow prediction model produced:

**【译文】** 以下是从现金流预测模型产出转换而来的 RDF 三元组摘录（图 4 中亦以紫色显示）：

```
<sc:supplier_124 sc:hasPredictedCashFlowValue "3529.0"^^xsd:decimal>
<sc:supplier_124 sc:hasTimestamp "2022-07-01T00:00:00Z">
```

**【原文】** As explained earlier, the request or query given by a user (e.g., the banker) is translated to RDF triples. The loan_request as an instance of the class Loan, together with its properties shown in red in Figure 4, captures the user input and links it to other relevant concepts in different knowledge graphs. The loan_requeest representation is extended by adding the details about the loan policy (e.g., a loan with an interest rate of 7.5% for 24 months) inferred from the loan policy model (shown in yellow), solely based on the similarity of a loan request with past loan data:

**【译文】** 如前所述，用户（如银行人员）给出的请求或查询被转换为 RDF 三元组。作为类 Loan 实例的 loan_request 连同其属性（图 4 中以红色显示），捕捉了用户输入，并将其与不同知识图谱中的其他相关概念相链接。loan_request 的表示被进一步扩展：加入由贷款政策模型推断出的贷款政策细节（例如一笔年利率 7.5%、期限 24 个月的贷款，以黄色显示），该推断仅基于贷款请求与历史贷款数据的相似性：

```
<sc:loan_request hasPredictedPolicy sc:PredictedLoanPolicy>
<sc:PredictedLoanPolicy sc:hasInterestRate "7.5"^^xsd:decimal>
<sc:PredictedLoanPolicy sc:hasLoanDuration "24.0"^^xsd:decimal>
```

**【原文】** The financial behavior model training, likewise, results in triples (also shown in brown) indicating the quality of payment history concerning both the suppliers and the logistic provider company.

**【译文】** 财务行为模型训练同样产生三元组（亦以棕色显示），用于表明供应商与物流服务商企业的付款历史质量：

```
<sc:supplier_124 sc:hasPaymentHistory "Good">
<sc:logistic_provider sc:hasPaymentHistory "Excellent">
```

**【原文】** Given that the content of the aforementioned knowledge graphs is interlinked, the reasoner can calculate values for parameters required to update and optimize loan policies for a given loan request. The outputs inferred by the reasoner (shown in blue) are constructed in several steps. First, it checks whether the loan request would satisfy all the rules and constraints represented in the funder's general domain knowledge graph. For instance, in the given example, the parameter loan-to-value ratio is calculated for the requested loan with a specific amount (USD 3000) and the cash flow prediction (USD 3529) of the SME supplier_124, which results in 85%:

**【译文】** 鉴于上述知识图谱的内容相互链接，推理器能够计算更新与优化给定贷款请求之贷款政策所需的参数值。推理器推断出的输出（以蓝色显示）经由若干步骤构建。首先，它检查该贷款请求是否满足资金提供方一般领域知识图谱中所表示的全部规则与约束。例如，在给定示例中，针对特定金额（3,000 美元）的申请贷款与中小供应商 supplier_124 的现金流预测值（3,529 美元），计算得到的贷款价值比参数为 85%：

```
<sc:LoanToValueRatio sc:hasParameter "3000.0"^^xsd:decimal>
<sc:LoanToValueRatio sc:hasParameter "10000.0"^^xsd:decimal>
<sc:LoanToValueRatio sc:hasValue "85.0"^^xsd:decimal>
```

**【原文】** This ratio violates the LoanToValueRatioRule's constraint by exceeding its threshold (80%). To maintain consistency in the knowledge graph, the reasoner has to adjust the predicted loan policy and deduce a new one (InferredLoanPolicy) by aligning the interest rate in a way that reduces the loan's risk:

**【译文】** 该比率超过了 LoanToValueRatioRule 的阈值（80%），因而违反了其约束。为维护知识图谱的一致性，推理器必须调整预测的贷款政策，并通过调整利率以降低贷款风险的方式推导出一项新政策（InferredLoanPolicy）：

```
<sc:InferredLoanPolicy sc:hasInterestRate "9.0"^^xsd:decimal>
<sc:InferredLoanPolicy sc:hasLoanDuration "3.0"^^xsd:decimal>
<sc:InferredLoanPolicy sc:hasMonthlyPayment "1,015.04"^^xsd:decimal>
<sc:InferredLoanPolicy sc:hasTotalInterest "45.11"^^xsd:decimal>
```

**【原文】** As previously mentioned, the interface incorporates a language model fine-tuned to also translate the inferred RDF into comprehensive and detailed natural language text as a response to the queries. With the inferred RDFs highlighted in blue, the large language model (LLM) can generate the explanatory text shown in Section 2.1.3 in response to the query.

**【译文】** 如前所述，界面层纳入了经过微调的语言模型，该模型还能将推断出的 RDF 转换为全面、详尽的自然语言文本，作为对查询的响应。以蓝色高亮的推断 RDF 为基础，大语言模型（LLM）即可生成第 2.1.3 节所示的解释性文本，以回应该查询。

**【原文】** The AI layer in the proposed model leverages the integration of data-driven and knowledge-driven approaches. It effectively utilizes formal language, such as RDF, as a unified gateway to connect and harmonize the various structures of machine learning outputs, expert knowledge content, and LLM outputs. This integration ensures coherence and enables a formal reasoner to make inferences and draw conclusions beyond what is directly represented in the data. This reasoning capability enables a more nuanced evaluation of loan requests and enhances the overall decision-making process.

**【译文】** 所提模型中的 AI 层充分利用了数据驱动方法与知识驱动方法的整合。它有效地将 RDF 等形式语言作为统一入口，用以连接并协调机器学习输出、专家知识内容与 LLM 输出的各种结构。这种整合确保了连贯性，并使形式化推理器能够进行推断并得出超越数据直接表示内容的结论。这种推理能力实现了对贷款请求更为细致的评估，并提升了整体决策过程。

---

## 4. 讨论（Discussion）

### 4.1 去中心化数据层（Decentralized Data Layer）

**【原文】** In the proposed model, the various AI models access a foundational decentralized data layer, which facilitates authorized queries to access specific data sets securely through an API. These data sets remain securely hosted within the respective data owner's environment. One of the key challenges in harnessing AI and data revolves around the secure exchange of sensitive information, whether across institutional boundaries or international borders. Distributed data architectures provide a robust solution to this challenge by enabling AI models to undergo training and refinement without necessitating the transfer of raw data. This approach ensures data availability, integrity, and confidentiality while fostering the development of advanced AI models.

**【译文】** 在所提模型中，各类 AI 模型访问一个基础性的去中心化数据层，该数据层通过 API 支持经授权的查询以安全访问特定数据集。这些数据集始终安全地托管在各自数据所有者的环境之中。利用 AI 与数据的关键挑战之一，在于敏感信息的安全交换，无论这种交换是跨越机构边界还是跨越国际边界。分布式数据架构为这一挑战提供了稳健的解决方案：它使 AI 模型能够在无需传输原始数据的情况下进行训练与优化。该方法在确保数据可用性、完整性与保密性的同时，促进了先进 AI 模型的开发。

**【原文】** Moreover, organizations can adeptly navigate the increasingly intricate regulatory landscape associated with global supply chains, upholding the principles of responsible data governance and mitigating compliance risks. More specifically, the issue of the privacy and security of data shared across entities, particularly in the context of cross-domain data sources and decentralized AI models, is addressed through a distributed data layer that relies on a data alliance protocol, as a solution to the privacy issue, where the user of the data needs to sign a contract with the provider on already defined features of the data. This contractual framework ensures that data sharing adheres to agreed-upon privacy standards and usage limitations. The use of predefined data features in these contracts helps in maintaining the confidentiality of sensitive information. It allows entities to share and access the necessary data without exposing the entire data set, thereby minimizing privacy risks. This approach is particularly vital in decentralized AI models, where data security and privacy are paramount due to the involvement of multiple stakeholders and diverse data sources. Concerns related to privacy, anti-money laundering (AML) Cardoso et al. (2022), know your customer (KYC) (PYMNTS (2018)), data bias, and other issues regarding the misuse of data can be effectively addressed through the establishment and implementation of a decentralized data layer.

**【译文】** 此外，组织能够灵活应对与全球供应链相关的日益复杂的监管格局，秉持负责任数据治理的原则并降低合规风险。更具体地说，跨实体共享数据的隐私与安全问题——尤其是在跨领域数据源与去中心化 AI 模型的背景下——通过一个依赖数据联盟协议的分布式数据层加以解决，作为隐私问题的解决方案，数据使用者需就预先界定的数据特征与数据提供方签订合同。这一合同框架确保数据共享遵循约定的隐私标准与使用限制。在这些合同中使用预定义的数据特征，有助于维护敏感信息的保密性：它使各实体能够共享和访问必要的数据而无需暴露整个数据集，从而将隐私风险降至最低。由于涉及多方利益相关者与多样化数据源，数据安全与隐私在去中心化 AI 模型中至关重要，因此该方法尤为关键。与隐私、反洗钱（AML，Cardoso et al. 2022）、了解你的客户（KYC，PYMNTS 2018）、数据偏差以及数据滥用等其他问题相关的关切，均可通过建立与实施去中心化数据层得到有效应对。

### 4.2 可扩展性（Scalability）

**【原文】** While scaling the architecture to accommodate larger data sets and diverse query types could face several challenges (in resource demands, maintenance complexity, potential slowdowns, etc.), the proposed model leverages pre-trained AI models and the concept of transfer learning to efficiently deal with large data sets. Pre-trained models, which have already learned patterns from vast amounts of data, provide a robust starting point. Through transfer learning, these models can be fine-tuned with SME-specific data, allowing them to adapt to the unique characteristics of different industries and data sizes. This approach not only enhances the model's accuracy and efficiency but also significantly reduces the computational resources and time required for training AI models from scratch. Together, the decentralized data model and the use of pre-trained models with transfer learning form a powerful combination, ensuring the model's scalability and adaptability to the varying data and industry-specific requirements of SMEs.

**【译文】** 尽管将架构扩展以容纳更大的数据集与更多样的查询类型可能面临若干挑战（资源需求、维护复杂性、潜在的性能下降等），所提模型借助预训练 AI 模型与迁移学习的概念来高效处理大规模数据集。预训练模型已经从海量数据中学习到模式，提供了稳健的起点。通过迁移学习，这些模型可以用中小企业特定的数据进行微调，从而适应不同行业与数据规模的独特特征。该方法不仅提升了模型的准确性与效率，还显著减少了从头训练 AI 模型所需的计算资源与时间。总体而言，去中心化数据模型与使用带迁移学习的预训练模型形成了强大的组合，确保模型具备可扩展性，并能适应中小企业差异化的数据与行业特定需求。

### 4.3 面向中小企业特定查询的适应性（Adaptability for SME-Specific Queries）

**【原文】** The fine-tuning process of the language model is highly adaptable for accommodating dynamic changes in the SME trade finance landscape and new types of queries. This flexibility is due to the model's data-driven learning capability, which allows for updates with new and relevant trade finance data. Incremental learning techniques enable the model to continuously integrate new information without complete retraining. Additionally, transfer learning methods help the model apply its pre-learned knowledge to the specific context of SME trade finance.

**【译文】** 语言模型的微调过程具有高度适应性，能够顺应中小企业贸易融资格局的动态变化与新型查询。这种灵活性源于模型的数据驱动学习能力，使其能够用新的相关贸易融资数据加以更新。增量学习技术使模型能够持续整合新信息而无需完全重新训练。此外，迁移学习方法有助于模型将其预学知识应用于中小企业贸易融资的具体情境。

### 4.4 贡献总结（Summary of Contributions）

**【原文】** This paper builds on the existing foundation for understanding SME challenges and proposes a novel reference architecture that integrates machine learning and reasoning methods with decentralized data assets. While previous studies have focused on financial innovation and supply chain finance (SCF) solutions to support SMEs, they often lack generalizability and require sophisticated technological infrastructure and high financial literacy. This paper offers a distinct approach by enabling business practitioners to understand complex challenges and make decisions using advanced computational models, thereby enhancing the resilience of global supply chains. Unlike existing AI-enabled solutions, such as ICC TradeFlow ICC Belgium (2019), which focuses on digitizing trade finance processes using AI and blockchain technology Rakshit et al. (2022), this paper's model uniquely combines AI orchestration with data decentralization. Both approaches aim to improve efficiency and access to finance for SMEs, but this paper's methodology distinctively emphasizes the interplay between AI and decentralized data, marking a different pathway in AI and technology innovation for trade finance.

**【译文】** 本文立足于理解中小企业困境的既有基础，提出一种新的参考架构，将机器学习与推理方法同去中心化数据资产相结合。以往研究聚焦于金融创新与供应链金融（SCF）方案以支持中小企业，但往往缺乏可推广性，且需要复杂的技术基础设施与较高的金融素养。本文提供了一条独特的路径：使业务从业者能够理解复杂挑战，并运用先进计算模型作出决策，从而增强全球供应链的韧性。与现有的赋能 AI 的解决方案（如 ICC TradeFlow，ICC Belgium 2019）不同——后者侧重于利用 AI 与区块链技术实现贸易融资流程数字化（Rakshit et al. 2022）——本文模型独特地将 AI 编排与数据去中心化相结合。两种路径都旨在提升中小企业的效率与融资可得性，但本文方法论显著强调 AI 与去中心化数据之间的相互作用，标志着贸易融资领域 AI 与技术创新的另一条路径。

### 4.5 应用总结（Summary of Applications）

**【原文】** The benefits of the proposed approach are manifold. As discussed in the introduction section, small and medium-sized enterprises (SMEs) can have increased access to pre-shipment trade finance, which will enable them to fulfill orders and expand their businesses. Over time, this approach can lead to providing automated and integrated financial services to small and medium-sized enterprise suppliers, offering tailored on-demand financing solutions to meet their specific needs. Furthermore, this integration simplifies the financing process for small and medium-sized enterprise suppliers, reducing administrative tasks and enhancing effectiveness. Similarly, the approach advanced in this paper lays the foundation for embedded finance offers, enabling SMEs with real-time access to financing and the ability to prioritize their core business activities, leading to growth and competitiveness in the market.

**【译文】** 所提方法的益处是多方面的。如引言部分所述，中小企业（SMEs）可以获得更多的装运前贸易融资渠道，从而能够履行订单并拓展业务。随着时间推移，该方法可为中小供应商提供自动化、一体化的金融服务，提供量身定制的按需融资方案以满足其特定需求。此外，这种一体化简化了中小供应商的融资流程，减少了行政事务并提升了效率。同样，本文提出的方法为嵌入式金融（embedded finance）服务奠定了基础，使中小企业能够实时获得融资，并专注于其核心业务活动，从而在市场中实现增长与竞争力。

**【原文】** Access to working capital is vital for the growth and success of businesses and the resilience of global supply chains. With access to an orchestrated suite of AI capacities and decentralized data assets, greater insight into the creditworthiness of SMEs can emerge enabling banks to offer uniquely tailored solutions to address SME liquidity concerns. This improved understanding allows banks to offer loans at more attractive rates, lowering the cost of capital for these companies.

**【译文】** 获得营运资金对企业的成长与成功以及全球供应链的韧性至关重要。借助经过编排的 AI 能力组合与去中心化数据资产，可以更深入地洞察中小企业的信用状况，使银行能够提供独特定制的解决方案来应对中小企业的流动性关切。这种更深入的理解使银行能够以更具吸引力的利率提供贷款，降低这些企业的资本成本。

---

## 5. 结论与未来工作（Conclusions and Future Work）

**【原文】** The proposed orchestrated AI framework comprises different types of AI models trained with diverse data sets. To harmonize the outcomes and models trained with distributed data sources, the authors employ knowledge graphs populated with outputs from these diverse models, rendering the entire process amenable to reasoning. This orchestrated AI approach plays a critical role in addressing questions that necessitate insights from various data sources. By empowering business practitioners to interact with a wide array of cross-industry data in a reliable manner, this paper showcases emerging frameworks currently undergoing pilot testing. These frameworks enhance the resilience and growth potential of small and medium-sized enterprises (SMEs) within the supply chain ecosystem. Furthermore, they shed light on innovative ways to deliver added value to financial service providers. Leveraging AI, these providers can gain a deeper understanding of cash flow dynamics across different SMEs, logistics providers, and ecosystem risks, ultimately enabling the provision of more efficient trade finance solutions to the market.

**【译文】** 所提出的编排式 AI 框架由不同类型的 AI 模型构成，这些模型以多样化数据集训练而成。为协调经分布式数据源训练的模型及其结果，作者采用以这些不同模型输出填充的知识图谱，使整个过程可进行推理。这种编排式 AI 方法在解决需要来自多种数据源之洞见的问题方面发挥关键作用。通过使业务从业者能够以可靠的方式与广泛的跨行业数据交互，本文展示了当前正处于试点测试中的新兴框架。这些框架增强了供应链生态系统中中小企业（SMEs）的韧性与增长潜力。此外，它们还为向金融服务提供方交付附加价值提供了创新途径。借助 AI，这些提供方能够更深入地理解不同中小企业与物流服务商的现金流动态以及生态系统风险，最终为市场提供更高效的贸易融资解决方案。

**【原文】** In summary, this paper presents a unique system that integrates a user-friendly interface layer using a finely tuned large language model with a novel reference architecture, tailored to address the diverse needs of supply chain users and roles. The interface facilitates interaction with the AI layer by transforming queries into formal scripts, which are then processed using a combination of machine learning techniques and knowledge-driven models. This innovative approach not only enhances data processing and model performance but also builds on the existing foundation of understanding SME challenges. It diverges from previous studies focused on financial innovation and supply chain finance (SCF) solutions, which typically lack generalizability and require complex technological infrastructures. In contrast, our system empowers business practitioners to tackle complex challenges and make informed decisions using advanced computational models, thereby strengthening global supply chain resilience. Our model distinctively blends AI orchestration with data decentralization, emphasizing the synergy between AI and decentralized data. This not only improves efficiency and financial access for SMEs but also represents a novel pathway in AI and technology innovation for trade finance, highlighting both similarities and key differences from previous research in this domain.

**【译文】** 总之，本文提出了一个独特的系统，它将使用经精细微调的大语言模型的友好界面层与新颖的参考架构相整合，专为满足供应链用户与角色的多样化需求而设计。该界面通过将查询转换为形式化脚本，促进与 AI 层的交互，随后运用机器学习技术与知识驱动模型的组合对这些脚本进行处理。这一创新方法不仅提升了数据处理与模型性能，还立足于理解中小企业困境的既有基础。它有别于以往聚焦金融创新与供应链金融（SCF）方案的研究——后者通常缺乏可推广性且需要复杂的技术基础设施。相比之下，我们的系统使业务从业者能够运用先进计算模型应对复杂挑战并作出知情决策，从而增强全球供应链韧性。我们的模型独特地将 AI 编排与数据去中心化相融合，强调 AI 与去中心化数据之间的协同效应。这不仅提升了中小企业的效率与融资可得性，也代表了贸易融资领域 AI 与技术创新的新路径，既与既有研究存在相似之处，也凸显了关键差异。

**【原文】** To validate the final responses from the AI models, especially given the diversity of data sets and varying economic conditions, the authors emphasize the involvement of human experts in the validation process. This approach recognizes the importance of human judgment and expertise in assessing the accuracy and reliability of AI-generated responses. The proposed system, therefore, functions more as an assistant to these experts than as a replacement for human decision-making. The AI models provide valuable insights and analyses, but the final decision-making authority rests with human experts, who can interpret and contextualize the AI's findings in a broader and more nuanced manner. This ensures a balanced and effective use of AI in complex and variable environments.

**【译文】** 为验证 AI 模型的最终响应——尤其考虑到数据集的多样性与经济条件的差异——作者强调人类专家参与验证过程。该方法承认人类判断与专业知识在评估 AI 生成响应的准确性与可靠性方面的重要性。因此，所提系统更像是这些专家的助手，而非人类决策的替代者。AI 模型提供有价值的洞见与分析，但最终决策权归属于人类专家，他们能够以更广阔、更细致的方式解读 AI 的发现并赋予其情境意义。这确保了在复杂多变的环境中平衡而有效地使用 AI。

**【原文】** In the next step, the authors aim to advance the presented model beyond its current demonstration-level implementation, which relies on artificially generated data. By harnessing real-world data in a live commercial setting, the objective is to validate the model's commercial, legal, operational, and ethical aspects, ensuring its practical viability and relevance.

**【译文】** 在下一步工作中，作者希望将所提模型从当前依赖人工生成数据的演示级实现向前推进。通过在真实商业环境中利用现实世界数据，目标是验证该模型在商业、法律、运营与伦理方面的可行性，确保其实际可存续性与现实相关性。

**【原文】** The benefits of the proposed approach are manifold, and as we discussed in the Introduction Section, they are as follows: Access to working capital is vital for the growth and success of businesses, especially multinational logistics firms. By granting funders access to their data, logistics providers not only increase insights into the creditworthiness of SMEs they work with but also enable banks to offer tailored solutions for liquidity concerns. The direct engagement approach ensures personalized and effective communication, providing the necessary support and financial solutions for logistics providers. Using advanced AI analytics to gain insights into invoices, payment terms, accounts receivable, accounts payable, and other financial aspects, banks can better understand the operations, cash flow, and business cycles of logistics providers. This improved understanding allows banks to offer loans at more attractive rates, lowering the cost of capital for these companies.

**【译文】** 所提方法的益处是多方面的，正如我们在引言部分所讨论的，具体如下：获得营运资金对企业的成长与成功至关重要，对跨国物流企业尤其如此。通过授权资金提供方访问其数据，物流服务商不仅增进了对其合作中小企业信用状况的洞察，还使银行能够针对流动性关切提供量身定制的解决方案。直接参与的方式确保了个人化且有效的沟通，为物流服务商提供必要的支持与金融解决方案。借助先进的 AI 分析技术洞察发票、付款条件、应收账款、应付账款及其他财务方面，银行能够更好地理解物流服务商的运营、现金流与商业周期。这种更深入的理解使银行能够以更具吸引力的利率提供贷款，降低这些企业的资本成本。

---

**作者贡献（Author Contributions）**：概念构思，W.H.、M.A.、H.R. 与 A.P.；初稿撰写，W.H. 与 M.A.；写作——审阅与编辑，W.H.、M.A.、P.Z.、H.R. 与 A.P.；可视化，M.A.、W.H. 与 P.Z.；监督，M.A.、W.H.、H.R. 与 A.P.；项目管理，W.H.；经费获取，H.R.。全体作者已阅读并同意稿件的发表版本。

**资助（Funding）**：本研究由加拿大 AI 超级集群计划 Scale-AI 资助，属于 Canard Bleu 倡议，项目编号 PR000394。

**数据可得性声明（Data Availability Statement）**：本文呈现的数据集不能随时公开获取，原因是数据属于一项正在进行的研究，且受法律限制无法公开。如需申请访问数据集，请联系 marjan.alirezaie@flybits.com。

**致谢（Acknowledgments）**：作者感谢加拿大 AI 超级集群计划 Scale-AI 对 Canard Bleu 倡议的支持，感谢 Canard Bleu 合作伙伴持续的支持与洞见。作者特别感谢：Scale AI 的 Julien Billot 与 Patrick Tammer；TD 银行的 Franklin Garrigues、Malcolm Jussawalla 与 Rizwan Khalfan；CEVA Logistics 的 Bradley Douma 与 Leiser Garcia；多伦多都会大学的 Natalie Alvarez 与 Richard Lachman；以及 Flybits 的 Jorge Ruis 与 Rachel Xue。华盛顿大学应用物理实验室的 Scott David 提供了富有洞见的编辑意见，作者对其付出的时间与努力深表感谢。作者还向匿名审稿人致以诚挚谢意，感谢其为提升本稿质量与结构所作的宝贵贡献。本稿使用了 TextCortex（https://textcortex.com/）提供的 AI 编辑与语法检查工具进行了英文润色。

**利益冲突（Conflicts of Interest）**：作者声明不存在利益冲突。

---

## 参考文献（References）

> 说明：参考文献按学术惯例保留英文原貌，不作翻译；格式与原刊一致。

Aslam, Uzair, Hafiz Ilyas Tariq Aziz, Aziz Sohail, and Nowshath Kadhar Batcha. 2019. An empirical study on loan default prediction models. *Journal of Computational and Theoretical Nanoscience* 16: 3483–88.

Bastos, Anson, Abhishek Nadgeri, Kuldeep Singh, Isaiah Onando Mulang, Saeedeh Shekarpour, Johannes Hoffart, and Manohar Kaul. 2021. RECON: Relation extraction using knowledge graph context in a graph neural network. Paper presented at the Web Conference 2021, Online, April 12–23, pp. 1673–85.

Bellotti, Anthony, Damiano Brigo, Paolo Gambetti, and Frederic Vrins. 2021. Forecasting recovery rates on non-performing loans with machine learning. *International Journal of Forecasting* 37: 428–44.

Brown, Tom, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D. Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, and et al. 2020. Language Models are Few-Shot Learners. In *Proceedings of the Advances in Neural Information Processing Systems*. Edited by H. Larochelle, M. Ranzato, R. Hadsell, M. Balcan and H. Lin. New York: Curran Associates, Inc., vol. 33, pp. 1877–901.

Cardoso, Mario, Pedro Saleiro, and Pedro Bizarro. 2022. LaundroGraph: Self-Supervised Graph Representation Learning for Anti-Money Laundering. Paper presented at the Third ACM International Conference on AI in Finance, New York, NY, USA, November 2–4, pp. 130–38.

Chen, Xiaohong, Xiaoding Wang, and Desheng Dash Wu. 2010. Credit Risk Measurement and Early Warning of SMEs: An Empirical Study of Listed SMEs in China. *Decision Support Systems* 49: 301–10.

Ciampi, Francesco, and Niccolo Gordini. 2009. Default Prediction Modeling for Small Enterprises: Evidence from Small Manufacturing Firms in Northern and Central Italy. *ERN: Model Construction & Estimation (Topic)*.

Dadteev, Kazbek, Boris Shchukin, and Sergey Nemeshaev. 2020. Using artificial intelligence technologies to predict cash flow. *Procedia Computer Science* 169: 264–68. Paper presented at the 10th Annual International Conference on Biologically Inspired Cognitive Architectures, BICA 2019, Seattle, WA, USA, August 15–19.

DiCaprio, Alisa, StevenYao Beck, and Fahad YingKhan. 2016. *2016 Trade Finance Gaps, Growth, and Jobs Survey*. Technical Report. Metro Manila: Asian Development Bank (ADP).

Gherghina, Stefan Cristian, Mihai Alexandru Botezatu, Alexandra Hosszu, and Liliana Nicoleta Simionescu. 2020. Small and Medium-Sized Enterprises (SMEs): The Engine of Economic Growth through Investments and Innovation. *Sustainability* 12: 347.

Hitzler, Pascal, Aaron Eberhart, Monireh Ebrahimi, Md Kamruzzaman Sarker, and Lu Zhou. 2022. Neuro-symbolic approaches in artificial intelligence. *National Science Review* 9: nwac035.

Hogan, Aidan, Eva Blomqvist, Michael Cochez, Claudia D'amato, Gerard De Melo, Claudio Gutierrez, Sabrina Kirrane, Jose Emilio Labra Gayo, Roberto Navigli, Sebastian Neumaier, and et al. 2021. Knowledge Graphs. *ACM Computing Surveys* 54: 1–37.

ICC Belgium. 2019. ICC TradeFlow Blockchain Platform Launches to Simplify Trade Processes. Available online: https://iccwbo.be/icc-tradeflow-blockchain-platform-launches-to-simplify-trade-processes/ (accessed on 20 December 2023).

International Chamber of Commerce. 2019. ICC TradeFlow Blockchain Platform Launches to Simplify Trade Processes. Available online: https://iccwbo.org/media-wall/news-speeches/icc-tradeflow-blockchain-platform-launches-to-simplify-trade-processes/ (accessed on 20 December 2023).

Li, Kang, J. Niskanen, M. Kolehmainen, and Mervi Niskanen. 2016. Financial innovation: Credit default hybrid model for SME lending. *Expert Systems with Applications* 61: 343–55.

Martin, Judith, and Erik Hofmann. 2017. Involving financial service providers in supply chain finance practices. *Journal of Applied Accounting Research* 18: 42–62.

McGeever, Niall, John McQuinn, and Samantha Myers. 2020. *SME Liquidity Needs during the COVID-19 Shock*. Financial Stability Notes 2/FS/20. Dublin: Central Bank of Ireland.

PYMNTS. 2018. Businesses Can't Just KYC, They Must Also KYCC. PYMNTS.com. Available online: https://www.pymnts.com/news/security-and-risk/2018/trulioo-kyc-due-diligence (accessed on 24 April 2019).

Rakshit, Sandip, Nazrul Islam, Sandeep Mondal, and Tripti Paul. 2022. Influence of blockchain technology in SME internationalization: Evidence from high-tech SMEs in India. *Technovation* 115: 102518.

Song, Hua, Kangkang Yu, and Qiang Lu. 2018. Financial service providers and banks' role in helping SMEs to access finance. *International Journal of Physical Distribution & Logistics Management* 48: 69–92.

Song, Zhou-lin, and Xiao-mei Zhang. 2018. Lending technology and credit risk under different types of loans to SMEs: Evidence from China. *International Review of Economics & Finance* 57: 43–69.

Telikani, Akbar, Amir H. Gandomi, and Asadollah Shahbahrami. 2020. A survey of evolutionary computation for association rule mining. *Information Sciences* 524: 318–52.

W3C. 2004. Resource Description Framework (RDF): Concepts and Abstract Syntax. Available online: http://www.w3.org/TR/2004/REC-rdf-concepts-20040210/ (accessed on 1 November 2023).

Weytjens, Han, Enrico Lohmann, and Martin Kleinsteuber. 2021. Cash Flow Prediction: MLP and LSTM Compared to ARIMA and Prophet. *Electronic Commerce Research* 21: 371–91.

Wong, Alfred, Wei Lu, Dean Tjosvold, and Jie Yang. 2016. Extending credit to small and medium size companies: Relationships and conflict management. *International Journal of Conflict Management* 27: 331–52.

Xie, Dairu, and Shilong Zhang. 2021. Machine Learning Model for Sales Forecasting by Using XGBoost. Paper presented at the 2021 IEEE International Conference on Consumer Electronics and Computer Engineering (ICCECE), Guangzhou, China, January 15–17, pp. 480–83.

Zhang, Haode, Haowen Liang, Yuwei Zhang, Li-Ming Zhan, Xiao-Ming Wu, Xiaowei Lu, and Albert Lam. 2022. Fine-tuning Pre-trained Language Models for Few-shot Intent Detection: Supervised Pre-training and Isotropization. Paper presented at the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Seattle, WA, USA, July 10–15, pp. 532–42.

Zulqurnain, Ali, Gongbing Bi, and Aqsa Mehreen. 2018. Does supply chain finance improve SMEs performance? The moderating role of trade digitization. *Business Process Management Journal* 26: 150–67.
