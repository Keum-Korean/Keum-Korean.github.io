// 1. 스크롤하면 내용이 부드럽게 나타나는 효과
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("visible"));
}

// 2. 상단 메뉴: 스크롤 시 구분선, 현재 보고 있는 섹션 표시
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = [...navLinks].map((a) => document.querySelector(a.getAttribute("href")));

function onScroll() {
  nav.classList.toggle("scrolled", window.scrollY > 10);

  let current = null;
  sections.forEach((sec, i) => {
    if (sec && sec.getBoundingClientRect().top < window.innerHeight * 0.35) current = i;
  });
  navLinks.forEach((a, i) => a.classList.toggle("active", i === current));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 3. P05 회차별 수료율·취창업률 차트
const kdtData = [
  { name: "4회차", done: 100, job: 49.4, doneN: "100/100", jobN: "49/99" },
  { name: "5회차", done: 94.5, job: 35.2, doneN: "104/110", jobN: "37/102" },
  { name: "6회차", done: 100, job: 29.5, doneN: "99/99", jobN: "29/98" },
  { name: "7회차", done: 90.1, job: 26.5, doneN: "64/71", jobN: "17/64" },
  { name: "8회차", done: 100, job: 37.2, doneN: "88/88", jobN: "32/86" },
  { name: "9회차", done: 100, job: 37.5, doneN: "44/44", jobN: "15/44" },
  { name: "10회차", done: 92.5, job: 51.2, doneN: "37/40", jobN: "20/39" },
];

const chart = document.getElementById("kdt-chart");
if (chart) {
  const plot = chart.querySelector(".chart-plot");
  const tip = chart.querySelector(".chart-tip");

  kdtData.forEach((d) => {
    const col = document.createElement("div");
    col.className = "cohort";
    col.innerHTML = `
      <div class="bar bar-a" style="height:${d.done}%"><span class="bar-val">${d.done}</span></div>
      <div class="bar bar-b" style="height:${d.job}%"><span class="bar-val">${d.job}</span></div>
      <span class="cohort-label">${d.name}</span>`;

    col.addEventListener("mouseenter", () => {
      tip.innerHTML = `
        <strong>${d.name}</strong>
        <i style="background:var(--accent)"></i>수료율 ${d.done}% (${d.doneN})<br />
        <i style="background:var(--series-b)"></i>취창업률 ${d.job}% (${d.jobN})`;
      const c = chart.getBoundingClientRect();
      const r = col.getBoundingClientRect();
      tip.classList.add("show");
      let left = r.left - c.left + r.width / 2 - tip.offsetWidth / 2;
      left = Math.max(0, Math.min(left, c.width - tip.offsetWidth));
      tip.style.left = `${left}px`;
      tip.style.top = `${plot.offsetTop - tip.offsetHeight + 8}px`;
    });
    col.addEventListener("mouseleave", () => tip.classList.remove("show"));

    plot.appendChild(col);
  });
}

// 4. 이메일 복사 버튼
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
}

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      showToast("이메일 주소를 복사했어요");
    } catch {
      showToast(btn.dataset.copy);
    }
  });
});
