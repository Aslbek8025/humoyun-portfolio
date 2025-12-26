// Active menu: qaysi sahifa ochiq bo'lsa, o'shani "active" qiladi
(function setActiveNav(){
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path) a.classList.add("active");
  });
})();

// KPI counter animatsiyasi
function animateCount(el, target, duration = 800){
  const start = 0;
  const startTime = performance.now();
  function tick(now){
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(start + (target - start) * progress);
    el.textContent = value;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-count]").forEach(el => {
    const target = parseInt(el.getAttribute("data-count"), 10);
    if (!Number.isNaN(target)) animateCount(el, target);
  });

  // Contact form: localStorage ga saqlab qo'yish (demo)
  const form = document.querySelector("#contactForm");
  if (form){
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.querySelector("#name").value.trim();
      const email = form.querySelector("#email").value.trim();
      const msg = form.querySelector("#message").value.trim();

      if (!name || !email || !msg){
        alert("Iltimos, barcha maydonlarni to‘ldiring!");
        return;
      }

      const data = { name, email, msg, time: new Date().toISOString() };
      const list = JSON.parse(localStorage.getItem("messages") || "[]");
      list.unshift(data);
      localStorage.setItem("messages", JSON.stringify(list));

      form.reset();
      alert("Xabaringiz saqlandi! (Demo: localStorage)");

      renderMessages();
    });

    renderMessages();
  }
});

function renderMessages(){
  const box = document.querySelector("#savedMessages");
  if (!box) return;

  const list = JSON.parse(localStorage.getItem("messages") || "[]");
  if (list.length === 0){
    box.innerHTML = `<p class="small">Hozircha saqlangan xabar yo‘q.</p>`;
    return;
  }

  box.innerHTML = list.slice(0,5).map(item => `
    <div class="card" style="margin-top:10px">
      <h3 style="margin-bottom:6px">${escapeHtml(item.name)} <span class="small">(${escapeHtml(item.email)})</span></h3>
      <p>${escapeHtml(item.msg)}</p>
      <div class="small">Vaqt: ${new Date(item.time).toLocaleString()}</div>
    </div>
  `).join("");
}

function escapeHtml(str){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}
