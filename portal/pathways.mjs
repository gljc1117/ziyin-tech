// Curated reading paths. Keep published findings, protocols and suggested
// review criteria distinguishable; the linked source remains unmodified.
import assert from 'node:assert/strict';

const benchmark = '/news/calcai-correspondence-identifiability-20261207';
const seam = '/news/calcai-fragment-seam-validation-method-20261121';
const paired = '/news/medical-ai-qualified-delivery-20261120';
const pelvis = '/news/pelvis-si-layered-delivery-resumable-workflow-20261022';
const procedure = '/news/henan-tcm-folk-technique-platform-research-20261011';
const quality = '/news/grassland-02-segmentation-quality-20260927';
const trace = '/news/grassland-10-standardization-traceability-20260927';
const guide = '/news/grassland-04-orthopedic-guides-20260927';
const shanghai = '/cases/shanghai-sixth-calcai';
const guangyuan = '/cases/guangyuan-orthopedics';
const calcai = '/products/calcai';
const si = '/products/chcomct-si';

const overview = {
  '/research': {
    label: '科研协作　/　立项依据',
    title: '哪些结论已有依据，哪些还需要验证？',
    entries: [
      ['合成实验能回答什么？',
        'CalcAI 断面对应实验中，主组合在 63 组阳性样本中仅 13 组严格通过。这个结果提示仍会漏掉正确的对应关系，不能用来估计临床复位成功率。',
        [['实验结果与局限', benchmark + '#s4'], ['看联合专利', '/about#sixth-grant']]],
      ['新流程能节省多少时间？',
        '天津骨盆建模小试提出，让两条流程处理同一份资料，先核对质量，再比较合格交付用时。实际能节省多少时间，还要等配对结果。',
        [['看配对验证设计', paired + '#s5'], ['看天津专题', '/research/tianjin']]],
      ['成果转化走到了哪一步？',
        '内医大二附院的骨折复位扎带可以查到专利转让节点。评估后续投入时，还要分别核对样件验证、生产条件和拟用场景。',
        [['看转让记录', '/about#im-band'], ['看院企合作历程', '/research/inner-mongolia']]]
    ]
  },
  '/products': {
    label: '产品选型　/　交付与验收',
    title: '验收软件、模型和导板，各要看什么？',
    entries: [
      ['软件要核对版本',
        '采购时把报价单上的名称、版本和功能逐项对照注册资料。Chcomct SM 2.0 的证载范围不能延伸到 chcomct SI 的自动建模演示。',
        [['SM 注册资料', '/qualifications/chcomct-sm'], ['SI 演示核对项', si + '#evidence']]],
      ['模型要核对结构',
        '先列出要观察的部位和应保留的边界，再对照数字版本核实实物的比例与分件。骨模型、器官轮廓模型各有使用限制。',
        [['骨模型用途', '/products/bone-model'], ['器官轮廓模型用途', '/products/organ-model']]],
      ['导板要核对设计',
        '截骨导板需要独立的设计确认。把定位面、截骨槽与对应的规划版本一起核对，设计改动后再确认受影响的部分。',
        [['截骨导板适用范围', '/products/osteotomy-guide'], ['设计变更复查', guide + '#s29']]]
    ]
  },
  '/cases': {
    label: '科室案例　/　读图与复核',
    title: '拿到一份三维成果，怎样判断是否符合需求？',
    entries: [
      ['要看清哪一处？',
        '广元科室交流中，妇科关注相邻器官和血管的位置，神经外科关注动脉分支。复核时可把必须同时看清的结构写在同一行。',
        [['妇科模型交流', '/cases/gyn'], ['神经外科观察角度', '/cases/neuro']]],
      ['交付物怎样对应？',
        '孝感的模型用于观察形态，膝关节导板另有设计确认环节。交接时分开核对模型比例、导板用途和医生确认的设计版本。',
        [['骨盆模型讨论', '/cases/pelvis'], ['膝关节导板记录', '/cases/xiaogan-knee-guides-2026']]],
      ['有分歧怎样记录？',
        '跟骨复位研究需要逐块比较候选位置。若整体轮廓相近，局部骨缘仍有差异，可保留两种方案并标记待复核部位。',
        [['足踝研究对照示例', shanghai + '#evidence'], ['逐段复核方法', seam + '#s2']]]
    ]
  },
  '/centers': {
    label: '院内试点　/　运行评估',
    title: '试点期满，医院如何判断是否扩大服务？',
    entries: [
      ['范围能否落实到科室？',
        '启动时先选一个科室和一类交付物，约定谁能提出需求、谁审核、谁签收。把科室交流与实际承接业务分开记录。',
        [['广元科室走访', '/centers/guangyuan'], ['河南进场运行', '/centers/henan']]],
      ['交付能否按期完成？',
        '用本期到期订单中按时签收的订单数，除以本期到期订单总数。逾期未交的也算在分母里。没有到期订单时不计算。',
        [['试点验收清单', '/hospital-guide#center'], ['合格交付计时', paired + '#s3']]],
      ['增加投入能解决什么？',
        '把工程师实际处理时间与排队、等待确认和退修用时分开。先找出延误最多的环节，再判断该补人员、调流程还是增加设备。',
        [['天津服务分工', '/centers/tianjin'], ['投入判断依据', paired + '#s6']]]
    ]
  }
};

// Each hospital has a distinct relationship and evidence base. These short
// review notes are intentionally independent of the chronology on each page.
const centers = {
  guangyuan: {
    label: '广元　/　启动后的科室走访',
    title: '三场科室会之后，如何选第一项试点？',
    intro: '启动会与三科交流留下了观察需求。评估服务量和交付周期，还需要实际订单与签收记录。',
    rows: [
      ['选任务', '可先从骨科选一类模型，约定需要单独显示的结构、比例和观察角度。'],
      ['定复核人', '医生指出必须看清的部位，工程师核查影像覆盖与模型分件，双方确认同一版成果。'],
      ['看返工', '按单记录补充沟通次数和退修原因，区分需求变化、遗漏结构和版本不一致。']
    ],
    links: [['骨科复核单示例', guangyuan + '#evidence'], ['三科共同选题', '/research/guangyuan']]
  },
  xiaogan: {
    label: '孝感　/　签约共建与科室协作',
    title: '同一中心的不同交付物，谁来确认？',
    intro: '以骨科的两项协作为例，建议分别保存模型审核、导板设计确认和实物交接记录。',
    rows: [
      ['骨盆模型', '科室提出观察重点。工程师按约定范围核对模型分件，交接时双方对照比例与方向。'],
      ['膝关节导板', '由医生确认规划及导板设计，工程师核对生产所用文件是否仍与确认版本一致。'],
      ['变更处理', '规划修改后，列出受影响的模型、导板与文件，逐项决定哪些需要重新确认。']
    ],
    links: [['共建签约记录', '/news/xiaogan-medical-center-2026'], ['膝关节规划与交接', '/cases/xiaogan-knee-guides-2026'], ['变更影响评估', trace + '#s14']]
  },
  henan: {
    label: '河南　/　院内服务运行',
    title: '从科室提出需求到实物交接，哪里容易等？',
    intro: '中心运行记录显示已开始承接业务。院方复盘时，可从一项任务查起，分别核对以下时间点。',
    rows: [
      ['收到需求', '记录首次提出需求和资料齐备的时间。需要补充的范围、用途或影像条件另列。'],
      ['设计确认', '记录提交科室审阅、收到反馈和完成修订的时间，保留前后版本与修改原因。'],
      ['实物签收', '把制造完成、质检通过、科室签收分别记时，便于定位等待发生在哪一步。']
    ],
    links: [['中心运行报道', '/news/henan-tcm-center-operation-20261112'], ['康复工程范围', '/cases/henan-rehab'], ['整单计时方法', paired + '#s3']]
  },
  tianjin: {
    label: '天津　/　院内技术服务',
    title: '有经销商参与，交接记录怎样贯通？',
    intro: '公开记录列明子殷为生产厂家，栩昕垚（北京）科技发展有限公司为经销商。以下事项建议三方在启动前约定。',
    rows: [
      ['需求确认', '科室写明关注节段、相邻结构、交付形式和期望时间，指定设计确认人。'],
      ['版本传递', '明确由谁转交需求与修改意见。生产方在制造前核对原订单、设计版本和确认记录。'],
      ['退修反馈', '约定签收与异常反馈的接收方，记录退回原因、处理责任人和再次交付时间。']
    ],
    links: [['项目运行记录', '/news/tianjin-hospital-3d-printing-operation-20261112'], ['病区沟通要点', '/cases/spine'], ['外协责任与追溯', trace + '#s15']]
  },
  'shanghai-sixth': {
    label: '上海六院　/　门诊服务与联合研究',
    title: '模型已经确认，能否据此评价复位方案？',
    intro: '骨块的原始形态和候选位置需要分开审核。门诊模型的交付记录，只能回答当次约定的观察需求。',
    rows: [
      ['模型审核', '对照源影像检查关键结构是否齐全、骨块是否被错误合并，保存修订后的版本。'],
      ['复位研究', '固定骨块编号与观察视角，比较不同摆位下的局部间隙和遮挡，由研究团队记录分歧。'],
      ['成果归档', '分开保存模型审核记录、候选方案评价和联合专利信息。CalcAI 仍限科研验证。']
    ],
    links: [['候选方案比较', shanghai + '#evidence'], ['联合专利记录', '/about#sixth-grant'], ['独立盲评设计', seam + '#s5']]
  },
  'inner-mongolia': {
    label: '内医大二附院　/　骨科设计协作',
    title: '两项导板设计，分别要核对什么？',
    intro: '运动医学和关节外科提出的定位任务不同。复盘设计时，先把预期用途、几何参照与测量方式逐项对应。',
    rows: [
      ['运动医学', '股骨骨道定位关注定位点和方向。比较设计与实测结果前，先统一参照坐标。'],
      ['关节外科', '截骨任务关注计划平面及其位置。设计改变时，回看定位面和截骨槽是否也要调整。'],
      ['使用范围', '不同用途分别核对产品资料与使用限制。截骨导板的注册范围不能直接套用到骨道定位。']
    ],
    links: [['关节外科实践记录', '/about#im-joint'], ['导板测量方法', guide + '#s19'], ['截骨导板资料', '/qualifications/osteotomy-guide']]
  }
};

const studies = {
  guangyuan: {
    label: '选题建议　/　尚待验证',
    title: '一份复核单能减少重复沟通吗？',
    intro: '可先在同一科室、同一类任务中比较使用复核单前后的差别。三场科室交流提供了选题线索。',
    rows: [
      ['统一起点', '从首次提交需求开始，到交付审核结束。事先约定同一轮来回确认如何计次。'],
      ['按单统计', '分别列出两期总单数、需要补充沟通的单数和每单沟通次数。未完成订单另列。'],
      ['查遗漏', '同步核对关键结构遗漏和退修情况。若任务难度变化，需分组解释沟通次数的差异。']
    ],
    links: [['骨科复核单示例', guangyuan + '#evidence'], ['科室交流原文', '/news/guangyuan-orthopedics-department-3d-printing-20261223'], ['过程指标设计', '/news/grassland-01-center-collaboration-20260927#s27']]
  },
  xiaogan: {
    label: '学术交流　/　后续研究建议',
    title: '从年会展示到比较研究，还缺哪些记录？',
    intro: '年会报道可以回看团队如何讨论导板。若要评价设计与交付的一致性，可从用途和版本两个维度整理资料。',
    rows: [
      ['分清任务', '将穿刺活检与术前定位分别登记，事先写清各自要确认的目标和交付物。'],
      ['核对版本', '由复核人对照医生确认的设计、制作文件与实物交接记录。无法对应的项目单列。'],
      ['限定结论', '逐类报告可追溯的任务数和全部纳入数。记录完整度只能说明交接情况，不能证明疗效。']
    ],
    links: [['年会报告', '/news/xiaogan-respiratory-meeting-3d-guide-20261114#s1'], ['呼吸科协作', '/cases/breath'], ['版本核对方法', trace + '#s9']]
  },
  henan: {
    label: '候选版研究　/　拟议核查方法',
    title: '换一位评审人，能找到当时那份材料吗？',
    intro: '可用一份虚构的特色技术申报材料测试档案交接。候选版流程与拟增设的科研功能须分别核查。',
    rows: [
      ['准备样本', '保留初稿、补充稿和获准展示的节选，给三份材料标明不同的版本号与用途。'],
      ['独立核对', '请另一位研究人员从评审意见反查送审稿，核对附件出处、提交时间和修改内容。'],
      ['检验权限', '查看公开页面是否只呈现获准内容。找错版本与展示越权分别记为问题，逐项复查。']
    ],
    links: [['候选版与拟增功能', procedure + '#s12'], ['独立评价方案', procedure + '#s15'], ['权益和伦理边界', procedure + '#s18']]
  },
  tianjin: {
    label: '配对验证方案　/　尚无节时结论',
    title: '如果只有一条流程按时完成，这一单怎么算？',
    intro: '天津骨盆小试方案要求先说明共有多少单、各完成多少单，再比较两条流程都完成的订单。',
    rows: [
      ['统一条件', '同一份合格资料、同一份需求清单和相同的质量标准。尽量隐藏方案名称，交叉复核。'],
      ['都已完成', '对质量可比的同一单，计算两条流程的用时差。另列工程师操作时间、排队和退修时间。'],
      ['单方完成', '不能直接计算完成时间差。保留该单，列明另一方超时、受阻或未通过审核的原因。']
    ],
    links: [['配对验证原文', paired + '#s5'], ['质量与时间的关系', paired + '#s4'], ['科研会前清单', '/hospital-guide#research']]
  },
  'shanghai-sixth': {
    label: '联合专利与工程实验　/　证据范围',
    title: '两块骨的断面相似，就能确认它们相邻吗？',
    intro: '上海六院与上海子殷的专利记录说明发明的授权情况。下面的数字来自子殷另行公开的合成实验，仅评价断面对应。',
    rows: [
      ['试验组成', '185 组合成实验中，162 组用于核查断面来源，其余 23 组仅作几何比较。'],
      ['主要结果', '主组合在 63 组阳性中仅 13 组同时达到各项要求。99 组阴性或歧义对照均通过。'],
      ['仍有遗漏', '新增盲测的 7 组阳性均未严格通过。控制错误相连的同时，仍会漏掉真实邻接。该实验无法推断临床复位效果。']
    ],
    links: [['专利授权记录', '/about#sixth-grant'], ['合成实验与门槛', benchmark + '#s2'], ['完整结果表', benchmark + '#s4']]
  },
  'inner-mongolia': {
    label: '成果转化　/　项目核查',
    title: '转化材料中的三个日期，各自证明什么？',
    intro: '核对院企合作历程时，建议把技术名称、权利主体与对应文件并排列出，分别追踪各个项目。',
    rows: [
      ['2024.07', '双方完成首项科技成果转化。查阅合作节点后，还需依据项目文件确认具体权利与义务。'],
      ['2024.11', '骨折复位扎带专利的著录项目变更生效。核查权属时，以该专利号对应的登记记录为准。'],
      ['2025.09', 'PEEK 骨科夹持器纳入国家医保信息业务编码标准数据库。支付条件仍需单独核实。']
    ],
    links: [['首项转化记录', '/about#im-transfer'], ['扎带专利转让', '/about#im-band'], ['夹持器编码进展', '/about#im-holder']]
  }
};

const details = {
  [si]: {
    label: 'chcomct SI　/　研发演示核对项',
    title: '骨盆模型改过一次，怎样确认打印用的是新版？',
    intro: '可请演示人员从一次修订反查审核和切片记录。以下为建议验收项，实际能力需按演示版本核对。',
    rows: [
      ['修订前后', '工程师对照源影像检查左右髋骨和骶骨。保留自动候选与修订版本，注明改动位置和理由。'],
      ['数字交付', '重新打开待交付模型，对照审核记录核查版本和结构。仅需数字成果的任务可在完成约定审核后交付。'],
      ['按需打印', '核查切片文件引用的模型版本。不一致时暂停，交由工程师复核。设备完成、实物质检和签收分别记录。']
    ],
    links: [['骨盆分层验收表', pelvis + '#s9'], ['中断与恢复试验设计', '/news/si-order-version-recovery-20261118#s5'], ['SM 注册范围', '/qualifications/chcomct-sm']]
  },
  [calcai]: {
    label: 'CalcAI　/　联合验证建议',
    title: '复位结果有分歧，先查分块还是摆位？',
    intro: '先固定输入的骨块版本。原位重建与复位候选各自留一份记录，便于判断误差出现在哪一环。以下仅供科研讨论。',
    rows: [
      ['原位重建', '对照参考标注，逐块登记漏分、误合并与过度拆分。保留人工修订前后的结果。'],
      ['候选摆位', '在同一组骨块上比较候选方案。分开检查是否生成合理候选，以及排序时是否把它排在前面。'],
      ['独立复核', '隐藏候选来源，统一观察角度，记录复核分歧。来源无法确认或没有合格候选的任务也要计入。']
    ],
    links: [['分块未获改善的实验', '/news/calcai-fragment-segmentation-negative-results-20261007#s5'], ['筛选与排序分析', seam + '#s3'], ['断面对应实验', '/research/shanghai-sixth#evidence']]
  },
  [guangyuan]: {
    label: '骨科交流　/　复核单填写示例',
    title: '一件等比例骨模型，交接单怎样写？',
    intro: '以下用教学模型演示填法。科室会记录了医生和工程师讨论的问题，示例不代表实际订单或院方制度。',
    rows: [
      ['科室需求', '需要从正面和侧面辨认同一处骨缘。保留相邻结构，数字模型可分件显示，实物按 1∶1 制作。'],
      ['工程复核', '核对左右方向、比例和分件清单。记录医生确认的数字版本，并在制作文件中注明对应版本。'],
      ['签收或退修', '科室对照两个视角检查实物。若关键骨缘被遮挡，标明位置与原因，修订后重新确认。']
    ],
    links: [['科室会原文', '/news/guangyuan-orthopedics-department-3d-printing-20261223'], ['结构保留方法', quality + '#s6'], ['骨模型使用限制', '/products/bone-model']]
  },
  [shanghai]: {
    label: '足踝科研　/　候选方案比较示例',
    title: '两种方案各有一处看不清，如何记录分歧？',
    intro: '以下用假设情形说明对照方法。固定骨块编号、颜色、比例和视角，先独立观察，再核对分歧。',
    rows: [
      ['方案甲', '整体外形连续，但相邻骨块遮挡了部分骨缘。将该处记为“无法判断”，单独显示后再看。'],
      ['方案乙', '同一段骨缘可以看清，局部却出现间隙。标出间隙所在位置，核对两侧骨缘是否确实对应。'],
      ['复核记录', '分别保存两组视图与观察意见。若对应关系仍不明确，保留未决项，不能仅凭外形选定复位方案。']
    ],
    links: [['骨缘对应与测量', seam + '#s2'], ['独立盲评方法', seam + '#s5'], ['CalcAI 研究范围', calcai]]
  }
};

const escapeText = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function render(note) {
  const links = items => '<div class="pw-links">' + items.map(([text, href]) =>
    '<a href="' + escapeText(href) + '">' + escapeText(text) + '<span aria-hidden="true"> →</span></a>'
  ).join('') + '</div>';

  const heading = '<div class="pw-heading"><div class="pw-label">' + escapeText(note.label) +
    '</div><h2 id="pw-title">' + escapeText(note.title) + '</h2>' +
    (note.intro ? '<p>' + escapeText(note.intro) + '</p>' : '') + '</div>';

  const body = note.entries
    ? '<div class="pw-columns">' + note.entries.map(([title, text, sources]) =>
      '<div class="pw-column"><h3>' + escapeText(title) + '</h3><p>' + escapeText(text) +
      '</p>' + links(sources) + '</div>'
    ).join('') + '</div>'
    : '<div class="pw-notes"><dl>' + note.rows.map(([title, text]) =>
      '<div><dt>' + escapeText(title) + '</dt><dd>' + escapeText(text) + '</dd></div>'
    ).join('') + '</dl>' + links(note.links) + '</div>';

  return '<section class="wrap pw ' + (note.entries ? 'pw-overview' : 'pw-detail') +
    '" id="evidence" aria-labelledby="pw-title">' + heading + body + '</section>';
}

// Work against the completed article and guide routes. Fail closed if a
// targeted layout changes or if any source paragraph is removed or renamed.
export function addPathways(files, routes) {
  const pages = new Map([...Object.entries(overview), ...Object.entries(details)]);
  for (const [key, note] of Object.entries(centers)) {
    pages.set('/centers/' + key, {...note, links: [...note.links, ['本院相关文章', '/news?center=' + key]]});
  }
  for (const [key, note] of Object.entries(studies)) pages.set('/research/' + key, note);

  const updates = new Map();
  for (const [path, note] of pages) {
    const file = routes[path];
    const html = files.get(file);
    assert(typeof html === 'string' && !html.includes('id="evidence"') && !html.includes('id="pw-title"'),
      'Missing or duplicate reading path on ' + path);
    const boundary = note.entries
      ? /<div class="hg-short">[^]*?<\/a><\/div>/g
      : /<section class="workintro"(?: id="scene")?>[^]*?<\/section>/g;
    const positions = [...html.matchAll(boundary)];
    assert.equal(positions.length, 1, 'Unexpected page introduction on ' + path);
    const at = positions[0].index + positions[0][0].length;
    assert(at > html.indexOf('<main') && at < html.indexOf('</main>') &&
      !positions[0][0].includes('<section ', 1), 'Nested or misplaced introduction on ' + path);
    const section = render(note);
    updates.set(file, html.slice(0, at) + section + html.slice(at));
  }
  for (const [path, note] of pages) {
    const refs = note.entries ? note.entries.flatMap(entry => entry[2]) : note.links;
    for (const [, href] of refs) {
      const [url, id] = href.split('#');
      const target = url.split('?')[0];
      const destination = updates.get(routes[target]) ?? files.get(routes[target]);
      assert(destination && (!id || destination.includes('id="' + id + '"')), path + ' links to missing ' + href);
    }
  }
  const original = files.get('index-text.js').toString();
  const end = original.indexOf(';\n;window.siteText[');
  assert(original.startsWith('window.siteText=') && end > 16);
  const index = JSON.parse(original.slice(16, end));
  for (const [path, note] of pages) {
    assert(typeof index[path] === 'string', path);
    index[path] += ' ' + render(note).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }
  index['/news'] += ' 全部文章 按医院和月份检索 合作动态 学术动态 技术进展 公司动态 学术观点 视频科普 专题导读';
  files.set('index-text.js', 'window.siteText=' + JSON.stringify(index) + original.slice(end));
  for (const [file, html] of updates) files.set(file, html);
}
