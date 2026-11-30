import type { CompanyNewsArticle } from "./company-news";

const articleTitle = "从业务繁忙走向组织成熟｜chcomct SI 多院点医学三维模型的交付与评价方法";
const handoffHeading = "三 岗位交接与模型版本核对";
const evaluationHeading = "五 小试评价指标和对照设计";

export const SI_MULTI_SITE_MODEL_DELIVERY: CompanyNewsArticle = {
  id: "chcomct-si-multi-site-model-delivery-20261130",
  title: articleTitle,
  sourceTitle: articleTitle,
  summary: "以骨盆解剖模型服务为例，提出适用于多院点的岗位交接、审核版本关联及异常回退方法，并给出评价工程师工时、首次复核通过率、AI覆盖率和下游返工的试点设计。",
  category: "学术观点",
  eventDate: "2026-11-30",
  dateLabel: "2026年11月30日 · 瑜秀瞳芯 · 工程方法与组织实践",
  sourcePublishedAt: "2026-11-30",
  status: "approved",
  numberedReferences: true,
  sourceAttribution: "作者 瑜秀瞳芯，子殷数智医学与临床转化中心。作者参与子殷科技 chcomct SI 的研发与组织管理。本文为企业技术文章，分析产出为流程设计与拟议评价方案。封面为基于合成形态制作的产品概念图。",
  referenceNote: "文献支持模型质控、指标选择和评价设计。chcomct SI 相关的人岗分工和阈值以各项目实际授权、适用范围和验证方案为准。",
  cover: {
    url: "/images/news/chcomct-si-multi-site-model-delivery-20261130.webp",
    width: 1672,
    height: 941,
    alt: "chcomct SI 医学影像三维重建与3D打印。合成骨盆影像、数字重建和实体模型的概念示意。",
  },
  gallery: [],
  sections: [
    {
      heading: "摘要",
      paragraphs: [
        "目的　将子殷科技多院点医工协作中的职责与交接要求，转化为可执行、可核对的医学三维模型交付方法。",
        "方法　以 chcomct SI 的骨盆解剖模型任务为示例，按临床需求、影像输入、自动建模、工程复核、制造和反馈梳理工作依赖。结合医学3D打印质控、组织惯例和医疗AI评价文献，设计交接记录和小试指标。",
        "分析产出　提出用任务编号、模型版本和放行记录管理交接，以结构级修正记录支持回归验证。拟于同类任务中比较全人工建模与AI辅助并经人工审核两种路径，联合观察人工投入、首次通过率、最终验收和下游返工。",
        "结论　多院点服务的改进可用质量、工时与返工的联合变化来评价。本文提供工程方法和验证设计，效果有待对照研究检验。",
        "关键词　医学三维重建、医学3D打印、医工协作、人机协同、交付质量",
      ],
    },
    {
      heading: "一 从跨院点交接定义研究问题",
      paragraphs: [
        "开展一项骨盆模型服务时，临床提出的“看骨盆”需要进一步落实到具体范围。整体骨盆与单侧髋臼模型所需保留的结构、交付形式和重点检查部位可能不同。仅上传一份影像或导出一个文件，接手人员仍需确认所做内容能否满足这项任务的用途。院点增加后，管理者需要为这类确认明确决定权、协调人和可检验的完成标准。",
        "组织惯例研究关注规则与日常实际行动之间的关系，指出执行中的变化可以成为修正规则的依据。[1] 在医工场景中，临床补充重点结构、工程师修正边界、生产核对版本等实际动作，都可以为任务模板和复核标准的改进提供线索。管理者应先和各岗位确认哪些动作必须留证，哪些信息可直接复用现有记录。",
      ],
    },
    {
      heading: "二 研究对象、资料与分析方法",
      paragraphs: [
        "本文采用工作流程分析。分析单位是一项经确认的医学解剖模型任务，以需求登记为起点，以交付及反馈记录为后续观察节点。骨盆模型为流程示例，记录与评价方案以 chcomct SI 的AI建模、工程复核和打印协同为研发情境，具体功能的启用以现场版本和验证范围为准。[2]",
        "分析按交接依赖展开。先确认下游开展工作的必要输入，再确定由谁确认、以什么形式留证，以及缺项时任务退回哪一步。RSNA 医学3D打印建议覆盖影像准备、分割、制造及质量控制，为分阶段检查提供了参考。[3] 本文的示例和方法基于项目流程与公开文献，评价段落为后续小试方案。",
      ],
    },
    {
      heading: handoffHeading,
      paragraphs: [
        "任务受理时，院点运营专员记录用途、目标部位、左右侧、拟交付形式和约定时点，按授权向工程人员提供必要影像。工程师用原始影像核对自动重建初稿，在重点结构、边界和方向上完成约定检查。临床含义存在疑问时，由相应临床人员确认，确认结论随任务记录。",
        "复核与放行关联到确定的模型版本。对工程修订，同时保留初稿与修订结果之间的关系。出现补传影像、变更目标结构或替换模型等情况时，按影响范围重做相关检查。切片、打印和实物验收引用同一有效版本。返工时区分数字模型问题和制造问题，以便送回能够处理该问题的岗位。",
        "任务协调人负责推进跨岗交接和反馈，工程复核、临床确认和制造放行分别由具有相应权限的人员承担。角色、版本及关键事件可追溯，是医疗AI持续治理的重要基础。[4]",
      ],
    },
    {
      heading: "四 修正记录如何进入研发验证",
      paragraphs: [
        "将每次修正记录在结构层级，保留任务编码、结构名称、模型版本、错误类型、修正原因及复核结果。骨盆任务可先关注左右侧错误、结构遗漏、相邻骨粘连、局部轮廓偏差和影像覆盖不足等类型。用经授权的必要记录定位问题，按实际用途保存影像与模型。",
        "同类问题出现后，先核对源影像、任务范围和编辑记录。受理口径造成的问题更新需求模板，制造问题回到工艺核对，能够重复出现的算法问题进入版本化回归用例。开发材料和保留验证病例按患者划分，版本更新后复查原问题及关键结构的新增偏差。拟扩大数据用途时，按新的用途核定审批和授权。",
      ],
    },
    {
      heading: evaluationHeading,
      paragraphs: [
        "小试可先选择影像范围明确、交付要求一致的骨盆任务，按院点、任务范围和影像质量分层。两条比较路径使用同一验收口径和同等资质的复核人员。可在同一病例上做配对比较，由不同工程师完成两条路径并平衡分配。条件允许时，验收人员对建模路径设盲。分析时考虑同一工程师承接多个任务产生的相关性，并按病例特征分层报告差异及不确定性。",
        "流程评价应拆开记录人工实际操作、机器运行、等待与日历周期。人工工时包含建模、修订、复核及转人工后的处理。报告中保留自动失败、切换人工和取消任务，并说明各类任务是否计入对应分母。计算中位数、四分位距及配对差异时，注明有效样本数、记录缺失和主要退回原因。试点前按用途约定关键质量项与测量方法。",
        "几何评价可按结构配置重叠与表面距离指标，另行检查左右侧、重点区域完整性及指定测量偏差。整体分割分数与局部交付要求同时判读。指标应匹配任务目的和目标结构特点。[5] 如后续开展真实临床环境评价，可参考 DECIDE-AI 的早期研究报告思路，分别记录人因、工作流与安全性观察。[6]",
      ],
    },
    {
      heading: "六 讨论与结论",
      paragraphs: [
        "工作流的净价值取决于自动产物到最终交付之间的投入变化。如果建模时间下降、复核修订时间上升，应结合总人工工时和下游返工重新判断。试点可先检查版本对应关系和关键缺陷拦截，再比较效率，逐步扩展到不同院点、影像条件和复杂度。",
        "不同科室的用途、影像质量和工程师经验会影响指标解释。单一部位的小试适用于完善流程和确定后续验证问题。实际推广前，需要在独立任务上评价适用范围、质量和资源投入。",
        "子殷把组织建设落到三件能核对的事上。临床意图能随任务交接，生产能追溯到复核放行的版本，工作中发现的错误能回到下一轮验证。沿着这三点开展记录与试点，才能判断流程是否帮助工程师减少重复劳动，并使多院点交付更稳定。",
      ],
    },
  ],
  sectionTables: {
    [handoffHeading]: {
      caption: "表1 医学三维模型任务的岗位交接与记录要求",
      columns: ["环节", "责任岗位", "供下游核对的记录"],
      rows: [
        ["需求与影像受理", "院点运营，临床人员确认用途", "任务编号、目标结构、左右侧、输出形式、约定交期与影像来源"],
        ["自动建模与修订", "工程人员", "输入引用、模型版本、关键结构检查和修正记录"],
        ["复核和制造放行", "具备相应权限的责任人员", "通过的模型版本、审核结论、挂起或退回原因"],
        ["制造、检验与交付", "生产、质量及院点人员", "切片与模型版本的关联、实物验收记录、交付回执与反馈"],
      ],
    },
    [evaluationHeading]: {
      caption: "表2 拟议小试指标及统计口径",
      columns: ["指标", "计算或记录口径"],
      rows: [
        ["人工实际工时", "以任务计，累计人员建模、修订、复核和异常处理的实际时间。"],
        ["AI覆盖率", "使用AI初稿进入工程复核的任务数 ÷ 按预设条件适用AI路径的入组任务数。另报未采用和转人工原因。"],
        ["首次复核通过率", "首次提交即通过的任务数 ÷ 提交工程复核的任务数。"],
        ["最终验收通过率", "在规定观察窗内达到统一验收条件的任务数 ÷ 入组任务数。另列取消、待验收及超窗任务。"],
        ["下游返工率", "因模型缺陷被下游退回的任务数 ÷ 进入下游的任务数。制造缺陷另行归因，保留返工次数。"],
        ["端到端交付周期", "需求登记至约定成果交付的日历时间，另报未交付数量、资料等待及设备等待。"],
      ],
    },
  },
  references: [
    {
      title: "Feldman MS, Pentland BT. Reconceptualizing Organizational Routines as a Source of Flexibility and Change. Administrative Science Quarterly. 2003, 48(1):94–118. DOI 10.2307/3556620.",
      url: "https://socialecology.uci.edu/sites/socialecology.uci.edu/files/users/feldmanm/Feldman_and_Pentland_2003.pdf",
      verification: "primary_full_text",
    },
    {
      title: "子殷科技. chcomct SI 自动建模与打印协同（产品研发与工程展示）.",
      url: "https://www.chcomct.cn/products/chcomct-si",
      verification: "primary_full_text",
    },
    {
      title: "Chepelev L, Wake N, Ryan J, et al. Radiological Society of North America (RSNA) 3D printing Special Interest Group (SIG): guidelines for medical 3D printing and appropriateness for clinical scenarios. 3D Printing in Medicine. 2018, 4:11. DOI 10.1186/s41205-018-0030-y.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6251945/",
      verification: "primary_full_text",
    },
    {
      title: "Lekadir K, Frangi AF, Porras AR, et al. FUTURE-AI: international consensus guideline for trustworthy and deployable artificial intelligence in healthcare. BMJ. 2025, 388:e081554. DOI 10.1136/bmj-2024-081554.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11795397/",
      verification: "primary_full_text",
    },
    {
      title: "Maier-Hein L, Reinke A, Godau P, et al. Metrics reloaded: recommendations for image analysis validation. Nature Methods. 2024, 21:195–212. DOI 10.1038/s41592-023-02151-z.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11182665/",
      verification: "primary_full_text",
    },
    {
      title: "Vasey B, Nagendran M, Campbell B, et al. Reporting guideline for the early stage clinical evaluation of decision support systems driven by artificial intelligence: DECIDE-AI. BMJ. 2022, 377:e070904. DOI 10.1136/bmj-2022-070904.",
      url: "https://www.bmj.com/content/377/bmj-2022-070904.full",
      verification: "primary_full_text",
    },
  ],
};
