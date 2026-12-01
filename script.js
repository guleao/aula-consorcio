// Interações da página: pixel, aviso do topo (+ contagem), revelar ao rolar e botões que levam ao grupo da aula.
(function () {
  const cfg = window.CONFIG || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Pixel da Meta: código oficial, ligado só se houver ID no config.js
  const pixelId = String(cfg.pixelMeta || "").replace(/\D/g, "");
  if (pixelId) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq("init", pixelId);
    fbq("track", "PageView");
  }
  const rastrear = (evento) => { if (pixelId && window.fbq) fbq("track", evento); };

  // sempre abrir no topo: o celular restaurava a posição antiga ou pulava para um #link
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  scrollTo(0, 0);

  $("#ano").textContent = new Date().getFullYear();

  // ---------- quando é a aula (config.js → avisoTopo) ----------
  if (Array.isArray(cfg.avisoTopo) && cfg.avisoTopo.length) {
    const texto = cfg.avisoTopo.join(" · ");
    $$("[data-quando]").forEach((el) => { el.textContent = texto; });
  }

  // contagem regressiva no topo (só se houver dataAula; some quando a hora passa)
  (function () {
    const alvo = cfg.dataAula ? new Date(cfg.dataAula).getTime() : NaN;
    if (!alvo || isNaN(alvo)) return;
    const caixa = $(".contagem"), num = $("b", caixa);
    const dois = (n) => String(n).padStart(2, "0");
    function tique() {
      const falta = alvo - Date.now();
      if (falta <= 0) { caixa.hidden = true; return false; }
      const d = Math.floor(falta / 864e5), h = Math.floor(falta / 36e5) % 24;
      const m = Math.floor(falta / 6e4) % 60, s = Math.floor(falta / 1e3) % 60;
      num.textContent = (d ? d + "d " : "") + dois(h) + "h " + dois(m) + "m " + dois(s) + "s";
      caixa.hidden = false;
      return true;
    }
    if (tique()) { const id = setInterval(() => { if (!tique()) clearInterval(id); }, 1000); }
  })();

  // ---------- todo botão leva direto pro grupo do WhatsApp ----------
  const grupo = String(cfg.linkGrupo || "").trim();
  if (grupo) {
    let contou = false;
    $$('a[href="#grupo"]').forEach((a) => {
      a.href = grupo;
      a.target = "_blank";
      a.rel = "noopener";
      // conta como inscrição (Lead) no pixel, uma vez por visita
      a.addEventListener("click", () => { if (!contou) { contou = true; rastrear("Lead"); } });
    });
  }

  // ---------- revelar ao rolar (em cascata dentro do mesmo grupo) ----------
  const grupos = new Map();
  $$(".revelar").forEach((el) => {
    const pai = el.parentElement;
    const n = grupos.get(pai) || 0;
    el.style.setProperty("--r", n);
    grupos.set(pai, n + 1);
  });
  if ("IntersectionObserver" in window && !semMovimento) {
    const obs = new IntersectionObserver((itens) => {
      itens.forEach((it) => {
        if (!it.isIntersecting) return;
        it.target.classList.add("visivel");
        obs.unobserve(it.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".revelar").forEach((el) => obs.observe(el));
  } else {
    $$(".revelar").forEach((el) => el.classList.add("visivel"));
  }

  // ---------- botão fixo no celular: aparece depois que o botão do topo sai da tela ----------
  const ctaTopo = $(".hero .botao");
  const ctaFinal = $(".dobra-3 .botao");
  const ctaFixo = $(".cta-fixo");
  let pedido = false;
  function aoRolar() {
    pedido = false;
    const passou = ctaTopo.getBoundingClientRect().bottom < 0;
    const final = ctaFinal.getBoundingClientRect().top < innerHeight;
    ctaFixo.classList.toggle("mostrar", passou && !final);
  }
  addEventListener("scroll", () => { if (!pedido) { pedido = true; requestAnimationFrame(aoRolar); } }, { passive: true });
  addEventListener("resize", aoRolar);
  aoRolar();
})();
