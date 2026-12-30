const stops = [
  {
    name: "佛山大学",
    role: "建筑学本科",
    time: "2020.09 — 2025.06",
    title: "从一张图纸开始",
    intro: "五年建筑学里，我在图纸和模型之间来回推敲，想象人走进空间后的每一步。",
    result: "优秀毕业设计 · 2 / 40",
    note: "如果把空间换成产品呢？",
    detail: "大四暑假，我参加了腾讯未来产品经理创造营，尝试做需求分析、拆解竞品，再用原型表达想法。画平面图时关心的动线，到了屏幕上，变成了用户完成任务的路径。"
  },
  {
    name: "深圳大学",
    role: "建筑硕士在读",
    time: "2025.09 — 2028.06（预计）",
    title: "把目光移到人身上",
    intro: "读研后，我把人因工程和人工智能放在一起研究，继续追问设计如何适应人的行为。",
    result: "2026 年一等学业奖学金",
    note: "人会怎么用它？",
    detail: "我开始留意人和工具配合时的细节。哪些信息应该先让人看到？哪些判断可以交给机器？后来做施工质检助手时，我把这两个问题带进了工地。"
  },
  {
    name: "逐界科技",
    role: "AI 产品经理实习生",
    time: "2026.02 — 2026.05",
    title: "让工单少填几遍",
    intro: "在深圳逐界科技，我和一线质检员梳理工作步骤，把查规范、判问题和填工单串在一起。",
    result: "原型验证 · 复杂质检耗时下降约 28%",
    note: "哪一步该由人来确认？",
    detail: "我让 AI 根据语音和照片查找规范、预填工单，由规则引擎执行判断，关键结论留给质检员确认。原型测试中，复杂任务从最高约 180 分钟缩短到 130 分钟以内。"
  },
  {
    name: "冰兰智能",
    role: "AI 语音产品经理实习生",
    time: "2026.06 — 2026.08",
    title: "听懂电话那一头",
    intro: "在深圳冰兰智能，我从车企的真实通话里找出机器人接错话的原因，调整对话策略，也搭起了运营工作台。",
    result: "运营工作台 · 典型任务吞吐量提升约 10 倍",
    note: "哪些通话最值得再听一遍？",
    detail: "我每月分析约 3,500 条通话，比较人工和机器的质检差异。遇到识别异常、前后矛盾或意外挂断，就优先交给人复核，普通通话则抽检。人工质检效率提升约 1.5 倍。"
  }
];

const journey = document.querySelector("#journey");
const stage = journey.querySelector(".journey-stage");
const route = journey.querySelector(".route");
const deck = journey.querySelector(".deck");
const level = journey.querySelector(".level");
const [previous, next] = journey.querySelectorAll(".journey-controls button");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const last = stops.length - 1;
let current = -1;

function jump(index) {
  const top = scrollY + journey.getBoundingClientRect().top;
  const distance = journey.offsetHeight - stage.offsetHeight;
  if (isPinned()) window.scrollTo({ top: top + distance * index / last, behavior: "instant" });
  show(index);
}

const markers = stops.map((stop, index) => {
  const marker = document.createElement("button");
  marker.type = "button";
  marker.textContent = stop.name;
  marker.addEventListener("click", () => jump(index));
  route.append(marker);
  return marker;
});

function show(index) {
  if (index === current) return;
  const direction = index > current ? 1 : -1;
  current = index;
  const stop = stops[index];
  previous.disabled = index === 0;
  next.disabled = index === last;
  level.textContent = "0" + (index + 1) + " / 0" + stops.length;
  markers.forEach((marker, i) => {
    marker.setAttribute("aria-current", i === index ? "step" : "false");
    marker.classList.toggle("visited", i < index);
  });

  const restoreFocus = deck.contains(document.activeElement);
  deck.innerHTML = `
    <article class="story">
      <div class="scene" aria-hidden="true"></div>
      <div class="story-copy">
        <p class="period">${stop.time}</p>
        <p class="role">${stop.name} · ${stop.role}</p>
        <div class="front">
          <h3>${stop.title}</h3>
          <p>${stop.intro}</p>
          <strong>${stop.result}</strong>
        </div>
        <div class="back" hidden>
          <h3>${stop.note}</h3>
          <p>${stop.detail}</p>
        </div>
        <button class="flip" type="button" aria-expanded="false">翻看手记 ↗</button>
      </div>
    </article>`;
  const scene = deck.querySelector(".scene");
  scene.classList.toggle("left-column", index % 2 === 0);
  // The right-hand illustrations extend slightly past the sheet's midpoint.
  scene.style.backgroundPosition = ["left top", "99% top", "left bottom", "97.5% bottom"][index];
  const card = deck.querySelector(".story");
  const flip = deck.querySelector(".flip");
  if (restoreFocus) flip.focus({ preventScroll: true });
  if (!reducedMotion.matches) {
    card.animate([
      { transform: `translateY(${direction * 32}px) rotate(${direction * 2}deg)`, opacity: .25 },
      { transform: "none", opacity: 1 }
    ], { duration: 380, easing: "cubic-bezier(.2,.8,.25,1)" });
  }
  flip.addEventListener("click", () => {
    const front = card.querySelector(".front");
    const back = card.querySelector(".back");
    front.hidden = !front.hidden;
    back.hidden = !front.hidden;
    flip.setAttribute("aria-expanded", String(front.hidden));
    flip.textContent = front.hidden ? "↙ 返回故事" : "翻看手记 ↗";
    if (!reducedMotion.matches) {
      card.animate([{transform:"perspective(950px) rotateY(-12deg)"}, {transform:"none"}], 300);
    }
  });
}

previous.onclick = () => jump(current - 1);
next.onclick = () => jump(current + 1);
journey.addEventListener("keydown", event => {
  if (event.key === "ArrowRight" && current < last) jump(current + 1);
  if (event.key === "ArrowLeft" && current > 0) jump(current - 1);
});

function isPinned() {
  return getComputedStyle(stage).position === "sticky";
}

function trackScroll() {
  if (!isPinned()) return;
  const distance = journey.offsetHeight - stage.offsetHeight;
  const progress = -journey.getBoundingClientRect().top / distance;
  show(Math.round(Math.max(0, Math.min(1, progress)) * last));
}

journey.hidden = false;
journey.style.setProperty("--steps", last);
show(0);
trackScroll();
window.addEventListener("scroll", trackScroll, { passive: true });
window.addEventListener("resize", trackScroll);
