
(() => {
  "use strict";

  const config = window.siteConfig;
  const dialog = document.querySelector("#dialog");
  const dialogBody = document.querySelector("#dialog-body");
  const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const price = (value) => currency.format(value);

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function httpUrl(value) {
    try {
      const parsed = new URL(value);
      return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : "";
    } catch {
      return "";
    }
  }

  function externalLink(url, label, className) {
    const link = element("a", label, className);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function list(values, className) {
    const ul = element("ul", "", className);
    ul.setAttribute("role", "list");
    ul.append(...values.map((value) => element("li", value)));
    return ul;
  }

  function showDialog(title, ...content) {
    const heading = element("h2", title);
    heading.id = "dialog-title";
    dialogBody.replaceChildren(heading, ...content);
    dialog.showModal();
  }

  function projectImage(project, device, width, height) {
    const image = element("img");
    image.src = device === "desktop" ? project.desktopImage : project.mobileImage;
    image.alt = "Interface de " + project.name + " em " + (device === "desktop" ? "computador" : "celular") + ", " + project.alt;
    image.width = width;
    image.height = height;
    image.decoding = "async";
    image.loading = "lazy";
    image.className = "project-" + device;
    return image;
  }

  const projectList = document.querySelector("#project-list");
  for (const [index, project] of config.projects.entries()) {
    const article = element("article", "", "project" + (project.featured ? " project-featured" : ""));
    article.id = "projeto-" + project.id;
    const media = element("figure", "", "project-media");
    media.append(projectImage(project, "desktop", 1440, 900), projectImage(project, "mobile", 390, 844));
    const info = element("div", "", "project-info");
    const meta = element("div", "", "project-meta");
    const number = element("span", String(index + 1).padStart(2, "0"), "project-number");
    meta.append(number, element("span", project.category + (project.concept ? " · Projeto conceitual" : "")));
    const action = externalLink(project.url, "Visualizar projeto", "button secondary");
    action.setAttribute("aria-label", "Visualizar projeto " + project.name + " (abre em nova aba)");
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("aria-hidden", "true");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "assets/icons/icons.svg#external");
    icon.append(use);
    action.append(icon);
    info.append(meta, element("h3", project.name), element("p", project.description),
      list(project.technologies, "tags"), action);
    article.append(media, info);
    projectList.append(article);
  }

  const planPrices = new Map();
  for (const plan of config.plans) {
    planPrices.set(plan.id, price(plan.price));
    const card = element("article", "", "plan" + (plan.recommended ? " recommended" : ""));
    const action = externalLink(config.whatsapp[plan.whatsapp], "Escolher " + plan.name,
      "button " + (plan.recommended ? "primary" : "secondary"));
    action.dataset.whatsapp = plan.whatsapp;
    card.append(
      element("div", plan.recommended ? "Recomendado" : "", "plan-label"),
      element("h3", plan.name),
      element("div", price(plan.price), "price"),
      element("p", plan.description),
      list(plan.features, "checks"),
      element("p", "Prazo estimado · " + plan.days.join(" a ") + " dias úteis", "delivery"),
      action
    );
    document.querySelector("#plan-list").append(card);
  }

  for (const node of document.querySelectorAll("[data-price]")) {
    if (planPrices.has(node.dataset.price)) node.textContent = planPrices.get(node.dataset.price);
  }
  const deliveryDays = config.plans.flatMap((plan) => plan.days);
  if (deliveryDays.length) {
    document.querySelector("#delivery-range").textContent =
      Math.min(...deliveryDays) + " a " + Math.max(...deliveryDays) + " dias úteis";
  }
  document.querySelector("#maintenance-price").textContent =
    "De " + price(config.maintenance.min) + " a " + price(config.maintenance.max) + "/mês";
  document.querySelector("#maintenance-min").textContent = price(config.maintenance.min) + "/mês";
  document.querySelector("#year").textContent = new Date().getFullYear();

  for (const link of document.querySelectorAll("a[data-social]")) {
    const url = httpUrl(config.social[link.dataset.social]);
    if (url) link.href = url;
  }

  if (config.portrait.src) {
    const image = element("img");
    image.src = config.portrait.src;
    image.alt = config.portrait.alt;
    image.width = 640;
    image.height = 480;
    image.loading = "lazy";
    image.addEventListener("load", () => document.querySelector(".portrait-mark").replaceWith(image), { once: true });
  }

  for (const link of document.querySelectorAll("a[data-whatsapp]")) {
    const url = config.whatsapp[link.dataset.whatsapp];
    if (url) link.setAttribute("href", url);
  }

  const privacy = document.querySelector("[data-privacy]");
  const privacyUrl = httpUrl(config.privacyUrl);
  if (privacyUrl) {
    privacy.replaceWith(externalLink(privacyUrl, privacy.textContent));
  } else {
    privacy.addEventListener("click", () => showDialog("Política de privacidade",
      element("p", "Esta página apresenta serviços e projetos. Ela não contém formulários, cookies próprios ou ferramentas de análise ativadas."),
      element("p", "Ao abrir um link externo, como WhatsApp ou uma rede social, o serviço de destino pode processar dados conforme a própria política. Se você enviar uma mensagem, o conteúdo será usado para responder ao contato e avaliar o pedido."),
      element("p", "Para solicitar informações sobre os dados de uma conversa, use o canal de atendimento pelo qual iniciou o contato.")));
  }

  const menu = document.querySelector(".menu");
  const nav = document.querySelector("#nav");
  document.documentElement.classList.add("js-enabled");
  const desktop = matchMedia("(min-width: 65rem)");
  function setMenu(open, restoreFocus = false) {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
    if (restoreFocus && !desktop.matches) menu.focus();
  }
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  desktop.addEventListener("change", () => setMenu(false));
  nav.addEventListener("click", (event) => {
    const sectionLink = event.target.closest('a[href^="#"]');
    if (sectionLink && !desktop.matches) {
      const section = document.querySelector(sectionLink.hash);
      section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
      setMenu(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dialog.open && nav.classList.contains("open")) setMenu(false, true);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".header")) setMenu(false);
  });

  const anchors = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const header = document.querySelector(".header");
  let frame = 0;
  function updateNavigation() {
    frame = 0;
    header.classList.toggle("scrolled", window.scrollY > 12);
    const cutoff = header.offsetHeight + 36;
    let active = anchors[0];
    for (const link of anchors) {
      if (document.querySelector(link.hash).getBoundingClientRect().top <= cutoff) active = link;
    }
    for (const link of anchors) {
      if (link === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  window.addEventListener("scroll", () => {
    if (!frame) frame = requestAnimationFrame(updateNavigation);
  }, { passive: true });
  window.addEventListener("resize", updateNavigation);
  updateNavigation();

  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const reveals = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("reveal-ready");
        entry.target.classList.remove("reveal-pending");
        reveals.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px 20px" });
    for (const node of document.querySelectorAll(".section .eyebrow, .timeline li, .project, .portfolio-cta")) {
      if (node.getBoundingClientRect().top <= innerHeight) continue;
      node.classList.add("reveal-pending");
      reveals.observe(node);
    }
  }
})();
