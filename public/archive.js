const works = window.awardWorks.toSorted((a, b) => b.year - a.year);
const filters = document.querySelector("#filters");
const query = document.querySelector("#query");
const year = document.querySelector("#year");
const category = document.querySelector("#category");
const grid = document.querySelector("#grid");
const count = document.querySelector("#count");
const detail = document.querySelector("#detail");
const detailBody = document.querySelector("#detail-body");

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text ?? "";
  return node;
}

function cover(work) {
  const node = element("div", "cover");
  node.dataset.style = work.coverStyle || "island";
  if (work.image) {
    const image = element("img", "");
    image.src = work.image;
    image.alt = work.imageAlt || work.title;
    node.append(image);
  } else {
    node.setAttribute("aria-hidden", "true");
    node.append(element("span", "cover-title", work.coverTitle || work.title));
  }
  return node;
}

function showDetail(work) {
  const title = element("h2", "", work.title);
  title.id = "detail-title";
  detailBody.replaceChildren(
    cover(work),
    element("p", "metadata", [work.year, work.category, work.demo && "示範作品"].filter(Boolean).join(" · ")),
    title,
    element("p", "author", work.author),
    element("p", "award", work.competition + " · " + work.award),
    element("p", "description", work.description)
  );
  detail.showModal();
}

function card(work) {
  const article = element("article", "card");
  const body = element("div", "card-body");
  const title = element("h3", "");
  const button = element("button", "card-link", work.title);
  button.type = "button";
  button.addEventListener("click", () => showDetail(work));
  title.append(button);
  body.append(
    element("p", "metadata", [work.year, work.category, work.demo && "示範"].filter(Boolean).join(" · ")),
    title,
    element("p", "author", work.author),
    element("p", "award", work.competition + " · " + work.award)
  );
  article.append(cover(work), body);
  return article;
}

function normalize(value) {
  return value.normalize("NFKC").toLocaleLowerCase("zh-Hant");
}

function render() {
  const terms = normalize(query.value).trim().split(/\s+/u).filter(Boolean);
  const results = works.filter(work => {
    const searchable = normalize([
      work.title, work.author, work.competition, work.award, work.year, work.category
    ].join(" "));
    return (!year.value || String(work.year) === year.value)
      && (!category.value || work.category === category.value)
      && terms.every(term => searchable.includes(term));
  });
  count.textContent = `共 ${results.length} 件作品`;
  grid.replaceChildren(...results.map(card));
  if (!results.length) {
    grid.append(element("p", "empty", "找不到符合條件的作品，請更換關鍵字或清除條件。"));
  }
}

for (const value of new Set(works.map(work => work.year))) year.add(new Option(value, value));
for (const value of new Set(works.map(work => work.category))) category.add(new Option(value, value));
document.querySelector("#demo-note").hidden = !works.some(work => work.demo);
filters.addEventListener("input", render);
filters.addEventListener("reset", () => requestAnimationFrame(render));
filters.addEventListener("submit", event => event.preventDefault());
render();
