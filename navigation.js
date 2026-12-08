const overview = document.querySelector("#overview");
const subjects = { b2b: document.querySelector("#b2b"), statistik: document.querySelector("#statistik"), rechnungswesen: document.querySelector("#rechnungswesen"), im: document.querySelector("#im") };
const semesterLabels = { wse: "WSE 26/27", sose: "SoSE 27" };
const pages = {
  semester: { title: "Semester", items: ["wse", "sose"] },
  wse: { title: "Wintersemester 2026/27", icon: "snowflake", items: ["b2b", "statistik", "rechnungswesen", "im"] },
  sose: { title: "Sommersemester 2027", icon: "sun", message: "Hier sind noch keine Fächer angelegt." },
  rechnungswesen: { title: "Externes Rechnungswesen", icon: "file" },
  statistik: { title: "Statistic", icon: "chart" },
  b2b: { title: "B2B Marketing", icon: "building" },
  im: { title: "International Management", icon: "globe" }
};

function pageUrl(page) {
  return "?" + new URLSearchParams({ seite: page });
}

function subjectUpdatedAt(page) {
  return Date.parse(subjects[page]?.dataset.updated) || 0;
}

function galleryIcon(name) {
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  const symbol = document.createElementNS(namespace, "use");
  icon.setAttribute("class", "study-icon gallery-icon");
  icon.setAttribute("aria-hidden", "true");
  symbol.setAttribute("href", "#icon-" + name);
  icon.append(symbol);
  return icon;
}

function updatePage() {
  const query = new URLSearchParams(location.search);
  const requestedPage = query.get("seite");
  const target = document.getElementById(location.hash.slice(1));
  const linkedSubject = Object.keys(subjects).find((key) => subjects[key].contains(target));
  const page = Object.hasOwn(pages, requestedPage) ? requestedPage : linkedSubject ?? "wse";
  const semester = (page === "wse" || pages.wse.items.includes(page)) ? "wse" : page;
  const current = pages[page];
  const subject = Object.hasOwn(subjects, page) ? subjects[page] : null;
  document.title = current.title + " · Digitale Lernzettel";

  const breadcrumbs = document.querySelector(".breadcrumbs");
  breadcrumbs.replaceChildren();
  const ancestors = page === "semester" ? [] : [["semester", "Semester"]];
  if (pages.wse.items.includes(page)) ancestors.push(["wse", semesterLabels.wse]);
  for (const [target, label] of ancestors) {
    const link = document.createElement("a");
    link.href = pageUrl(target);
    link.textContent = label;
    const separator = document.createElement("span");
    separator.textContent = "›";
    separator.setAttribute("aria-hidden", "true");
    breadcrumbs.append(link, separator);
  }
  const active = document.createElement("span");
  active.textContent = semesterLabels[page] || current.title;
  active.setAttribute("aria-current", "page");
  breadcrumbs.append(active);

  document.querySelector(".brand").href = pageUrl("semester");
  for (const link of document.querySelectorAll(".semesters a")) {
    const target = new URL(link.href).searchParams.get("seite");
    link.href = pageUrl(target);
    if (target === semester) link.setAttribute("aria-current", target === page ? "page" : "true");
    else link.removeAttribute("aria-current");
  }
  for (const panel of Object.values(subjects)) panel.hidden = panel !== subject;
  overview.hidden = Boolean(subject);
  overview.replaceChildren();
  if (!subject) {
    const header = document.createElement("header");
    const title = document.createElement("h1");
    title.textContent = current.title;
    header.append(title);
    overview.append(header);
    if (current.items) {
      const list = document.createElement("ul");
      list.className = "gallery";
      const items = [...current.items].sort((first, second) =>
        subjectUpdatedAt(second) - subjectUpdatedAt(first)
      );
      for (const target of items) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = pageUrl(target);
        link.className = "gallery-card";
        const label = document.createElement("span");
        label.textContent = pages[target].title;
        link.append(galleryIcon(pages[target].icon), label, galleryIcon("arrow"));
        item.append(link);
        list.append(item);
      }
      overview.append(list);
    } else {
      const message = document.createElement("p");
      message.textContent = current.message;
      overview.append(message);
    }
  }

  if (!subject) return;
  const sections = [...subject.querySelectorAll(".notes > section")];
  const chapterLinks = subject.querySelectorAll(".contents a");
  const targetChapter = target?.closest(".notes > section");
  const chapter = sections.includes(targetChapter) ? targetChapter : sections[0];
  for (const section of sections) section.hidden = section !== chapter;
  for (const link of chapterLinks) {
    if (link.hash === "#" + chapter.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  for (const group of subject.querySelectorAll(".chapter-group")) {
    group.open = Boolean(group.querySelector('a[aria-current="location"]'));
  }
  if (target && chapter.contains(target)) target.scrollIntoView();
}

window.addEventListener("hashchange", updatePage);
updatePage();
