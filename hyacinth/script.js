document.addEventListener("DOMContentLoaded", () => {
  // 动态生成花瓣
  for (let i = 0; i < 20; i++) {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.top = 100 + Math.random() * 20 + "vh";
    petal.style.animationDuration = 5 + Math.random() * 5 + "s";
    petal.style.animationDelay = Math.random() * 5 + "s";
    document.body.appendChild(petal);
  }

  // 3秒后跳转到主页
  setTimeout(() => {
    window.location.href = "home.html";
  }, 3000);
});
