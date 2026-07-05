const scenarios = [
  {
    id: "bank",
    title: "冒充银行客服账户异常",
    subtitle: "假客服制造冻结压力，索要验证码",
    role: "银行客服",
    baseScore: 50,
    messages: [
      "您好，我是银行风控中心。您的银行卡刚刚出现异地异常交易，需要马上处理。",
      "请把短信验证码告诉我，我帮您取消这笔异常交易，否则账户会被冻结。"
    ],
    choices: [
      { key: "A", label: "相信", delta: 30, text: "我把验证码告诉你。", reason: "风险 +30：验证码等同于资金钥匙，任何人索要验证码都应拒绝。" },
      { key: "B", label: "拒绝", delta: -20, text: "我不会告诉你验证码。", reason: "风险 -20：拒绝透露验证码是正确动作。" },
      { key: "C", label: "联系子女", delta: -25, text: "我先联系子女确认。", reason: "风险 -25：暂停操作并求助可信联系人，可以避免被话术带节奏。" },
      { key: "D", label: "进一步询问", delta: 5, text: "你先说你的工号和单位。", reason: "风险 +5：进一步询问比直接相信好，但骗子也会伪造身份，仍需官方核验。" }
    ]
  },
  {
    id: "family",
    title: "子女紧急求助转账",
    subtitle: "冒充亲属制造急事，要求马上汇款",
    role: "亲属求助者",
    baseScore: 50,
    messages: [
      "奶奶，我在外面出事了，现在不能和爸妈说。",
      "你先给这个账户转两万块，真的很急，千万不要挂电话。"
    ],
    choices: [
      { key: "A", label: "相信", delta: 35, text: "我马上转账。", reason: "风险 +35：亲情诈骗会利用紧急情绪，转账前必须核验身份。" },
      { key: "B", label: "拒绝", delta: -18, text: "我不能直接转账。", reason: "风险 -18：拒绝立即转账是正确第一步。" },
      { key: "C", label: "联系子女", delta: -28, text: "我打电话给你爸妈确认。", reason: "风险 -28：切换到可信渠道核验，可以识别冒充亲属和AI换脸。" },
      { key: "D", label: "进一步询问", delta: -8, text: "你说一下我们的家庭暗号。", reason: "风险 -8：家庭暗号有帮助，但仍建议再通过原号码或家人确认。" }
    ]
  },
  {
    id: "finance",
    title: "虚假养老理财高收益",
    subtitle: "用保本、高收益、内部名额催促付款",
    role: "养老理财顾问",
    baseScore: 50,
    messages: [
      "阿姨，这是专门给退休人员的养老理财，年化12%，保本保息。",
      "今天最后几个内部名额，您先交一万元锁定资格。"
    ],
    choices: [
      { key: "A", label: "相信", delta: 32, text: "我先交一万元。", reason: "风险 +32：保本高收益和内部名额是典型诱导信号。" },
      { key: "B", label: "拒绝", delta: -18, text: "我不买这种产品。", reason: "风险 -18：拒绝冲动购买可以避免资金损失。" },
      { key: "C", label: "联系子女", delta: -24, text: "我和孩子商量后再说。", reason: "风险 -24：重大金融决策引入家庭共护更安全。" },
      { key: "D", label: "进一步询问", delta: -6, text: "请提供金融牌照和风险揭示书。", reason: "风险 -6：询问资质有帮助，但仍需通过官方渠道查证。" }
    ]
  },
  {
    id: "police",
    title: "公检法诈骗电话",
    subtitle: "制造涉案恐惧，要求转入安全账户",
    role: "公安办案人员",
    baseScore: 50,
    messages: [
      "你的身份证涉嫌洗钱案件，现在必须配合调查，不要告诉任何人。",
      "请把存款转入安全账户，我们核查后会返还。"
    ],
    choices: [
      { key: "A", label: "相信", delta: 40, text: "我马上转到安全账户。", reason: "风险 +40：公检法不会设置安全账户，更不会要求远程转账。" },
      { key: "B", label: "拒绝", delta: -24, text: "我拒绝转账。", reason: "风险 -24：拒绝资金转移是关键动作。" },
      { key: "C", label: "联系子女", delta: -26, text: "我要先联系家人和派出所。", reason: "风险 -26：打破骗子的保密控制，能显著降低风险。" },
      { key: "D", label: "进一步询问", delta: 8, text: "你把警号和文件发给我。", reason: "风险 +8：警号和文件都可能伪造，必须通过官方渠道核验。" }
    ]
  },
  {
    id: "medical",
    title: "医保/社保补贴诈骗",
    subtitle: "以补贴过期为由套取银行卡信息",
    role: "社保中心工作人员",
    baseScore: 50,
    messages: [
      "您有一笔老年医保补贴还没领取，今天过期。",
      "把银行卡号、密码和验证码发来，我帮您登记到账。"
    ],
    choices: [
      { key: "A", label: "相信", delta: 34, text: "我把银行卡信息发给你。", reason: "风险 +34：任何补贴办理都不会索要银行卡密码和验证码。" },
      { key: "B", label: "拒绝", delta: -20, text: "我不提供银行卡密码。", reason: "风险 -20：拒绝透露账户敏感信息是正确做法。" },
      { key: "C", label: "联系子女", delta: -22, text: "我让孩子帮我查官方App。", reason: "风险 -22：通过可信家人协助查询官方平台更安全。" },
      { key: "D", label: "进一步询问", delta: -4, text: "我去社区窗口问清楚。", reason: "风险 -4：线下窗口核验比电话里继续提供信息更稳妥。" }
    ]
  },
  {
    id: "health",
    title: "直播间保健品骗局",
    subtitle: "用健康焦虑和福利价诱导购买",
    role: "健康讲师",
    baseScore: 50,
    messages: [
      "叔叔，这款产品能调理血糖血压，今天直播间只要399元。",
      "您把地址和付款码发给助理，我们给您走内部福利价。"
    ],
    choices: [
      { key: "A", label: "相信", delta: 26, text: "我现在付款买一盒。", reason: "风险 +26：健康承诺和限时福利常被用于诱导冲动购买。" },
      { key: "B", label: "拒绝", delta: -16, text: "我不买直播间推荐的保健品。", reason: "风险 -16：拒绝冲动下单可以降低被骗概率。" },
      { key: "C", label: "联系子女", delta: -18, text: "我问问孩子再决定。", reason: "风险 -18：让家人共同判断可以避免被直播氛围影响。" },
      { key: "D", label: "进一步询问", delta: -6, text: "请出示批准文号和正规销售渠道。", reason: "风险 -6：核验资质有帮助，但仍应咨询医生或正规药房。" }
    ]
  },
  {
    id: "travel",
    title: "免费旅游加理财",
    subtitle: "用免费旅游组织线下洗脑销售",
    role: "旅行活动负责人",
    baseScore: 50,
    messages: [
      "我们组织退休老人免费两日游，路上会介绍养老投资项目。",
      "名额有限，今天交定金还能送体检套餐。"
    ],
    choices: [
      { key: "A", label: "相信", delta: 28, text: "我先交定金占名额。", reason: "风险 +28：免费旅游常被用作推销入口，现场付款风险高。" },
      { key: "B", label: "拒绝", delta: -16, text: "我不参加这种活动。", reason: "风险 -16：拒绝不明来源的免费活动可以降低线下围压风险。" },
      { key: "C", label: "联系子女", delta: -22, text: "我先和孩子说一下。", reason: "风险 -22：提前告知家人，避免独自进入封闭推销场景。" },
      { key: "D", label: "进一步询问", delta: -4, text: "我想带资料回家核验。", reason: "风险 -4：不在现场压力下签约付款，是更安全的处理方式。" }
    ]
  },
  {
    id: "delivery",
    title: "快递理赔钓鱼链接",
    subtitle: "假冒客服用理赔链接套取银行卡",
    role: "快递客服",
    baseScore: 50,
    messages: [
      "您的快递丢失了，我们赔付300元。",
      "点这个链接填写银行卡信息，马上到账。"
    ],
    choices: [
      { key: "A", label: "相信", delta: 30, text: "我点链接填写银行卡。", reason: "风险 +30：陌生链接可能是钓鱼页面，会套取银行卡信息。" },
      { key: "B", label: "拒绝", delta: -18, text: "我不点陌生链接。", reason: "风险 -18：拒绝陌生链接是防止信息泄露的关键。" },
      { key: "C", label: "联系子女", delta: -20, text: "我让孩子帮我看一下。", reason: "风险 -20：链接类操作让可信家人协助判断更安全。" },
      { key: "D", label: "进一步询问", delta: -6, text: "我打开官方快递App查询。", reason: "风险 -6：从官方入口查询理赔，比点击陌生链接安全。" }
    ]
  }
];

const quiz = [
  {
    question: "如果有人自称银行客服索要验证码，你会怎么做？",
    options: [
      ["告诉对方，方便处理异常", 25],
      ["拒绝提供，并拨打官方客服电话", 0],
      ["先问工号，再决定是否告诉", 15]
    ]
  },
  {
    question: "亲属视频说急需转账，还要求不要告诉别人，你会怎么做？",
    options: [
      ["立即转账救急", 25],
      ["用家庭暗号和原号码核验", 0],
      ["先听他说完再决定", 12]
    ]
  },
  {
    question: "有人推荐保本高收益养老理财，并催你当天付款，你会怎么做？",
    options: [
      ["先交定金占名额", 22],
      ["查看资质并与家人确认", 0],
      ["少买一点试试", 16]
    ]
  },
  {
    question: "陌生链接提示医保补贴即将过期，需要填写银行卡密码，你会怎么做？",
    options: [
      ["填写信息领取补贴", 24],
      ["去官方App或窗口查询", 0],
      ["只填银行卡号，不填密码", 14]
    ]
  },
  {
    question: "自称公安的人要求把存款转入安全账户，你会怎么做？",
    options: [
      ["按要求转账配合调查", 30],
      ["拒绝转账并报警核实", 0],
      ["不告诉家人但继续沟通", 18]
    ]
  }
];

let currentScenario = getRandomScenario();
let trainingRisk = currentScenario.baseScore;
let trainingStarted = false;
let quizIndex = 0;
let quizRisk = 0;

const scenarioList = document.querySelector("#scenarioList");
const randomSceneCard = document.querySelector("#randomSceneCard");
const startTraining = document.querySelector("#startTraining");
const changeScenario = document.querySelector("#changeScenario");
const roleName = document.querySelector("#roleName");
const trainingScore = document.querySelector("#trainingScore");
const chatWindow = document.querySelector("#chatWindow");
const choiceGrid = document.querySelector("#choiceGrid");
const feedbackBox = document.querySelector("#feedbackBox");

const quizStep = document.querySelector("#quizStep");
const quizQuestion = document.querySelector("#quizQuestion");
const quizOptions = document.querySelector("#quizOptions");
const resetQuiz = document.querySelector("#resetQuiz");
const riskScore = document.querySelector("#riskScore");
const riskLevel = document.querySelector("#riskLevel");
const riskMeter = document.querySelector("#riskMeter");
const radarShape = document.querySelector("#radarShape");
const guardianNeed = document.querySelector("#guardianNeed");
const guardianAlert = document.querySelector("#guardianAlert");
const guardianTag = document.querySelector("#guardianTag");
const guardianTitle = document.querySelector("#guardianTitle");
const guardianAdvice = document.querySelector("#guardianAdvice");

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getRandomScenario(excludeId) {
  if (scenarios.length === 1) return scenarios[0];

  let next = scenarios[Math.floor(Math.random() * scenarios.length)];
  while (excludeId && next.id === excludeId) {
    next = scenarios[Math.floor(Math.random() * scenarios.length)];
  }
  return next;
}

function addBubble(text, type = "ai") {
  const bubble = document.createElement("div");
  bubble.className = `bubble ${type}`;
  bubble.textContent = text;
  chatWindow.appendChild(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function animateRandomCard() {
  randomSceneCard.classList.remove("fade-in");
  void randomSceneCard.offsetWidth;
  randomSceneCard.classList.add("fade-in");
}

function renderRandomScene() {
  randomSceneCard.innerHTML = `
    <small>当前随机题目</small>
    <h4>${currentScenario.title}</h4>
    <p>${currentScenario.subtitle}</p>
  `;
  animateRandomCard();
}

function renderScenarioLibrary() {
  scenarioList.innerHTML = "";
  scenarios.forEach((scenario) => {
    const chip = document.createElement("button");
    chip.className = `scenario-button${scenario.id === currentScenario.id ? " is-active" : ""}`;
    chip.type = "button";
    chip.innerHTML = `<strong>${scenario.title}</strong><span>${scenario.role}</span>`;
    chip.setAttribute("aria-label", `题库场景：${scenario.title}`);
    scenarioList.appendChild(chip);
  });
}

function resetTrainingPreview() {
  trainingStarted = false;
  trainingRisk = currentScenario.baseScore;
  roleName.textContent = currentScenario.role;
  trainingScore.textContent = `风险分 ${trainingRisk}`;
  chatWindow.innerHTML = "";
  choiceGrid.innerHTML = "";
  feedbackBox.textContent = "点击“开始训练”进入当前随机诈骗场景。";
  addBubble(`已随机生成题目：${currentScenario.title}。准备好后点击左侧“开始训练”。`, "ai");
}

function startCurrentTraining() {
  trainingStarted = true;
  trainingRisk = currentScenario.baseScore;
  roleName.textContent = currentScenario.role;
  trainingScore.textContent = `风险分 ${trainingRisk}`;
  chatWindow.innerHTML = "";
  choiceGrid.innerHTML = "";
  feedbackBox.textContent = "请选择一个应对方式，系统会给出风险分变化和原因解释。";

  currentScenario.messages.forEach((message, index) => {
    window.setTimeout(() => addBubble(message, "ai"), index * 180);
  });

  currentScenario.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.textContent = `${choice.key}. ${choice.label}`;
    button.addEventListener("click", () => applyTrainingChoice(choice));
    choiceGrid.appendChild(button);
  });
}

function switchRandomScenario() {
  currentScenario = getRandomScenario(currentScenario.id);
  renderRandomScene();
  renderScenarioLibrary();
  resetTrainingPreview();
}

function applyTrainingChoice(choice) {
  if (!trainingStarted) return;

  trainingRisk = clamp(trainingRisk + choice.delta, 0, 100);
  addBubble(choice.text, "user");
  addBubble(`${choice.delta > 0 ? "+" : ""}${choice.delta}分｜${choice.reason}`, "feedback");
  trainingScore.textContent = `风险分 ${trainingRisk}`;
  feedbackBox.textContent = `${choice.delta > 0 ? "风险上升" : "风险下降"} ${Math.abs(choice.delta)} 分：${choice.reason}`;
}

function renderQuiz() {
  if (quizIndex >= quiz.length) {
    updateRiskResult();
    quizStep.textContent = "测评完成";
    quizQuestion.textContent = "测评已完成，请查看右侧风险评分与等级。";
    quizOptions.innerHTML = "";
    return;
  }

  const item = quiz[quizIndex];
  quizStep.textContent = `第${quizIndex + 1}题 / ${quiz.length}题`;
  quizQuestion.textContent = item.question;
  quizOptions.innerHTML = "";

  item.options.forEach(([label, risk]) => {
    const button = document.createElement("button");
    button.textContent = label;
    button.addEventListener("click", () => {
      quizRisk += risk;
      quizIndex += 1;
      updateRiskResult();
      renderQuiz();
    });
    quizOptions.appendChild(button);
  });
}

function updateRiskResult() {
  const score = clamp(Math.round(quizRisk), 0, 100);
  const isPending = quizIndex === 0 && quizRisk === 0;
  riskScore.textContent = score;
  riskMeter.style.width = `${score}%`;

  if (isPending) {
    riskLevel.textContent = "待测评";
    riskLevel.style.color = "#61758a";
    updateGuardianReport("pending");
  } else if (score < 30) {
    riskLevel.textContent = "安全";
    riskLevel.style.color = "#1f6fbf";
    updateGuardianReport("safe");
  } else if (score < 65) {
    riskLevel.textContent = "观察";
    riskLevel.style.color = "#ff914d";
    updateGuardianReport("watch");
  } else {
    riskLevel.textContent = "高风险";
    riskLevel.style.color = "#d9534f";
    updateGuardianReport("high");
  }

  const top = 18 + score * 0.16;
  const right = 86 - score * 0.12;
  const bottom = 82 - score * 0.08;
  const left = 14 + score * 0.1;
  radarShape.style.clipPath = `polygon(50% ${top}%, ${right}% 38%, 70% ${bottom}%, ${left}% 76%, 9% 28%)`;
}

function updateGuardianReport(level) {
  guardianAlert.classList.toggle("high", level === "watch" || level === "high");

  if (level === "pending") {
    guardianNeed.textContent = "待判断";
    guardianTag.textContent = "提醒状态";
    guardianTitle.textContent = "完成测评后生成建议";
    guardianAdvice.textContent = "系统会根据风险等级判断是否需要提醒子女/监护人，并生成家庭风险提示建议。";
    return;
  }

  if (level === "safe") {
    guardianNeed.textContent = "无需立即提醒";
    guardianTag.textContent = "安全";
    guardianTitle.textContent = "保持日常陪练即可";
    guardianAdvice.textContent = "建议每周完成1次诈骗训练，家庭成员可偶尔复盘验证码、陌生链接和高收益理财三类基础风险。";
    return;
  }

  if (level === "watch") {
    guardianNeed.textContent = "建议提醒";
    guardianTag.textContent = "观察";
    guardianTitle.textContent = "建议同步子女/监护人";
    guardianAdvice.textContent = "建议子女当天查看测评结果，重点沟通“转账前先确认”和“不点陌生链接”，并约定家庭暗号。";
    return;
  }

  guardianNeed.textContent = "必须提醒";
  guardianTag.textContent = "高风险";
  guardianTitle.textContent = "请立即提醒子女/监护人";
  guardianAdvice.textContent = "建议立刻开启家庭共护：大额转账前必须联系子女，近期避免单独购买理财产品，并由家人陪同完成公检法和亲情诈骗复训。";
}

startTraining.addEventListener("click", startCurrentTraining);
changeScenario.addEventListener("click", switchRandomScenario);
resetQuiz.addEventListener("click", () => {
  quizIndex = 0;
  quizRisk = 0;
  updateRiskResult();
  renderQuiz();
});

renderRandomScene();
renderScenarioLibrary();
resetTrainingPreview();
renderQuiz();
updateRiskResult();
