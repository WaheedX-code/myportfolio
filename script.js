// Interactive risk register: threat -> fix -> proof
const REGISTER = [
  { threat: "A JWT algorithm-confusion weakness in OpsShield's authentication could let an attacker forge trusted tokens.",
    fix: "Token verification hardened so only the expected algorithm and signing material are accepted.",
    proof: "Tracked in the findings log with severity, root cause and a verified fix checked against the actual commit diff." },
  { threat: "Refresh tokens were stored in plaintext, so a database leak would hand attackers live session material.",
    fix: "Token storage redesigned so leaked database contents no longer yield usable credentials.",
    proof: "Fix verified in code review against the diff, not the commit message — one partially-implemented fix was caught this way." },
  { threat: "A broken audit-chain check falsely reported integrity on a live admin endpoint — the tamper-evidence control was lying.",
    fix: "Chain verification corrected so altered records are actually detected and reported.",
    proof: "Re-tested on the live endpoint; integrity reporting now matches the underlying records." },
  { threat: "Any organisation member could reassign tasks or bypass approval via direct status manipulation in the task workflow.",
    fix: "Horizontal-privilege gap escalated and closed with server-side authorization on the approval path.",
    proof: "Mapped to the feature's named threat model and verified closed in the 28-finding remediation log." }
];
const detail = document.getElementById("regDetail");
const rows = document.querySelectorAll(".reg-row");
function showReg(i) {
  const r = REGISTER[i];
  detail.innerHTML = "<b>Threat</b><br>" + r.threat + "<br><b>Fix</b><br>" + r.fix + "<br><b>Proof</b><br>" + r.proof;
  rows.forEach((row, j) => {
    row.classList.toggle("active", j === i);
    row.setAttribute("aria-selected", j === i ? "true" : "false");
  });
}
rows.forEach(row => row.addEventListener("click", () => showReg(Number(row.dataset.reg))));
showReg(0);

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// Scroll reveal + animated counters (respect reduced motion)
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function countUp(el) {
  const target = Number(el.dataset.count);
  if (reduced) { el.textContent = target; return; }
  const start = performance.now(), dur = 1100;
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
