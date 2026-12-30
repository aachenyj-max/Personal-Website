const works = [
  {
    id: "hypershell",
    category: "competitions",
    type: "黑客松",
    title: "HyperShell 智能外骨骼",
    result: "黑客松赛道 TOP 2",
    role: "项目负责人",
    date: "2026.06 — 08",
    question: "登山时，什么时候该多借一把力？",
    intro: "第一次走长线的登山者很难预估后半程还要用多少力。我们为外骨骼设计了一套助力方案，让人少看屏幕，也能及时调整节奏。",
    steps: [
      ["上山前", "结合路线坡度、过往路线经验和个人步态，把整条路拆成几段，分别规划助力强度。"],
      ["行进中", "把步频变化和累计运动量转成直观的「人体电量」。遇到关键调整，先用语音征求登山者的同意。"],
      ["下山后", "把实际表现和原计划放在一起复盘，生成路线经验卡，给下一次出行留下参考。"]
    ],
    link: "https://github.com/xswdd666/trailsync"
  },
  {
    id: "inspection",
    category: "projects",
    type: "逐界科技",
    title: "建筑施工质检助手",
    result: "原型测试 · 复杂任务耗时下降约 28%",
    role: "AI 产品经理实习生",
    date: "2026.02 — 05",
    question: "从拍下现场问题到开出工单，要几步？",
    intro: "质检员发现问题后，需要翻规范、核实测量结果，再把同一批信息写进工单。我从现场检查流程入手，把这些动作串起来。",
    steps: [
      ["找到依据", "质检员用语音或照片记录现场情况。系统提取检查项和测量数据，检索相关规范，列出判断依据。"],
      ["确认结论", "规则引擎执行判断，AI 预填工单。关键结论由质检员确认，整改异常时，工单可以退回或升级。"],
      ["验证原型", "在原型测试中，复杂任务耗时从最高约 180 分钟降至 130 分钟以内，单位时间可处理的任务量提升约 38%。"]
    ]
  },
  {
    id: "operations",
    category: "projects",
    type: "冰兰智能",
    title: "AI 外呼运营工作台",
    result: "典型任务吞吐量提升约 10 倍",
    role: "AI 语音产品经理实习生",
    date: "2026.06 — 08",
    question: "每天重复的操作，先把哪一步交给工具？",
    intro: "车企外呼团队反复处理数据、维护线路、配置机器人。我把高频操作整理成脚本，逐步搭建了一套团队可用的网页工作台。",
    steps: [
      ["确定优先级", "我按操作频率、人工成本和出错风险给任务排序，先处理重复次数多、步骤清楚的工作。"],
      ["从脚本到网页", "把标准操作写成脚本，先做成桌面工具，再迭代为网页工作台，加入批量数据处理、看板和智能助手。"],
      ["检验效率", "工作台让典型任务吞吐量提升约 10 倍。通话质检则单独采用机器初审、高风险复核和普通抽检，人工质检效率提升约 1.5 倍。"]
    ]
  }
];

function artwork(work) {
  return `<div class="work-art art-${work.id}" aria-hidden="true"></div>`;
}

function renderGallery(grid) {
  const filters = document.querySelectorAll(".filters button");
  function select(category) {
    for (const button of filters) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    }
    const selection = works.filter(work => category === "all" || category === work.category);
    grid.innerHTML = selection.map(work => `
      <a class="work-card" href="project.html?id=${work.id}&amp;from=${category}">
        <div class="work-meta">${work.type}<span aria-hidden="true">↗</span></div>
        ${artwork(work)}
        <h3>${work.title}</h3>
        <p class="work-result">${work.result}</p>
      </a>`).join("");
  }
  const initial = new URLSearchParams(location.search).get("filter");
  select(Array.from(filters).some(button => button.dataset.filter === initial) ? initial : "all");
  for (const button of filters) {
    button.onclick = () => {
      const category = button.dataset.filter;
      const url = new URL(location.href);
      if (category === "all") url.searchParams.delete("filter");
      else url.searchParams.set("filter", category);
      history.replaceState(null, "", url);
      select(category);
    };
  }
}

function renderCase(container) {
  const params = new URLSearchParams(location.search);
  const work = works.find(item => item.id === params.get("id")) || works[0];
  const index = works.indexOf(work);
  const from = params.get("from");
  const filter = works.some(item => item.category === from) ? from : "all";
  const back = filter === "all" ? "index.html#works" : `index.html?filter=${filter}#works`;
  const before = works[(index + works.length - 1) % works.length];
  const after = works[(index + 1) % works.length];
  document.title = work.title + " · Finnean";
  container.innerHTML = `
    <header class="case-nav">
      <a href="${back}">← 返回作品集</a>
      <span>0${index + 1} / 0${works.length}</span>
    </header>
    <article>
      <div class="case-cover">
        <div>
          <p class="work-meta">${work.type} · ${work.date}</p>
          <h1>${work.title}</h1>
          <p>${work.role}</p>
          <p class="work-result">${work.result}</p>
          ${work.link ? `<a class="source-link" href="${work.link}" target="_blank" rel="noopener">查看 GitHub 项目 ↗</a>` : ""}
        </div>
        ${artwork(work)}
      </div>
      <div class="case-story">
        <h2>${work.question}</h2>
        <p>${work.intro}</p>
        ${work.steps.map(([title, text]) => `<section><h3>${title}</h3><p>${text}</p></section>`).join("")}
      </div>
    </article>
    <nav class="case-nav" aria-label="切换作品">
      <a href="project.html?id=${before.id}&amp;from=${filter}">← ${before.title}</a>
      <a href="project.html?id=${after.id}&amp;from=${filter}">${after.title} →</a>
    </nav>`;
}

const gallery = document.querySelector(".works-grid");
if (gallery) renderGallery(gallery);
else if (document.querySelector(".case")) renderCase(document.querySelector(".case"));

