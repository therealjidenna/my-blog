// ADD YOUR POSTS HERE. Newest first.
// Each post's "tag" automatically becomes a filter button on the home page.
const posts = [
  {
    id: "welcome",
    title: "Welcome to Trending Topic",
    tag: "Intro",
    date: "December 3, 2026",
    excerpt: "This is my first post. Here is what this blog is about.",
    content: `
      <p>Welcome to Trending Topic! This is my very first post, built entirely on my phone.</p>
      <h3>What you will find here</h3>
      <p>The topics people are talking about right now, explained simply.</p>
      <p>Thanks for stopping by.</p>
    `
  },
  {
    id: "second-post",
    title: "My second post",
    tag: "Trending",
    date: "December 3, 2026",
    excerpt: "Another example post to show how the list looks.",
    content: `
      <p>Replace this text with your own writing.</p>
    `
  },
  {
    id: "third-post",
    title: "My third post",
    tag: "Tech",
    date: "December 3, 2026",
    excerpt: "An example post in a different category.",
    content: `
      <p>Replace this text with your own writing.</p>
    `
  }
];

// EDIT YOUR ABOUT PAGE HERE
const about = {
  intro: "Trending Topic is a blog about the things people are talking about right now, explained in a simple and honest way.",
  author: "Hi, I'm the writer behind Trending Topic. I share what I find interesting, and I hope you enjoy reading it.",
  contactText: "Contact me",
  contactLink: "mailto:youremail@example.com"
};

const BLOG_NAME = "Trending Topic";

const app = document.getElementById("app");
const back = document.getElementById("back");
const barTitle = document.getElementById("bar-title");
const tabHome = document.getElementById("tab-home");
const tabAbout = document.getElementById("tab-about");

// Remembers your search and category while you read a post and come back
let query = "";
let activeTag = "All";

function setTab(name) {
  tabHome.classList.toggle("active", name === "home");
  tabAbout.classList.toggle("active", name === "about");
}

function toast(message) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = message;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add("show"), 10);
  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 300);
  }, 2000);
}

function plainText(html) {
  return html.replace(/<[^>]*>/g, " ");
}

function renderChips() {
  const tags = ["All", ...new Set(posts.map(p => p.tag))];
  document.getElementById("chips").innerHTML = tags.map(t => `
    <button class="chip ${t === activeTag ? "active" : ""}" data-tag="${t}">${t}</button>
  `).join("");
}

function renderResults() {
  const q = query.trim().toLowerCase();
  const list = posts.filter(p => {
    const tagOk = activeTag === "All" || p.tag === activeTag;
    const text = (p.title + " " + p.excerpt + " " + p.tag + " " + plainText(p.content)).toLowerCase();
    return tagOk && (!q || text.includes(q));
  });

  document.getElementById("results").innerHTML = list.length
    ? list.map(p => `
        <article class="card" onclick="location.hash='${p.id}'">
          <span class="tag">${p.tag}</span>
          <h2>${p.title}</h2>
          <p>${p.excerpt}</p>
          <span class="date">${p.date}</span>
        </article>
      `).join("")
    : `<p class="empty">No posts found.</p>`;
}

function showList() {
  setTab("home");
  back.hidden = true;
  barTitle.textContent = BLOG_NAME;
  document.title = BLOG_NAME;

  app.innerHTML = `
    <h1 class="large-title">${BLOG_NAME}</h1>
    <p class="subtitle">What's trending now</p>
    <div class="search">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <circle cx="11" cy="11" r="7"></circle>
        <line x1="16.5" y1="16.5" x2="21" y2="21"></line>
      </svg>
      <input id="search" type="search" placeholder="Search posts" autocomplete="off">
    </div>
    <div id="chips" class="chips"></div>
    <div id="results"></div>
  `;

  const input = document.getElementById("search");
  input.value = query;
  input.addEventListener("input", () => {
    query = input.value;
    renderResults();
  });

  document.getElementById("chips").addEventListener("click", e => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    activeTag = btn.dataset.tag;
    renderChips();
    renderResults();
  });

  renderChips();
  renderResults();
  window.scrollTo(0, 0);
}

async function sharePost(p) {
  const url = location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: p.title, text: p.excerpt, url: url });
    } catch (e) {}
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    toast("Link copied");
  } catch (e) {
    window.prompt("Copy this link:", url);
  }
}

function showPost(id) {
  const p = posts.find(x => x.id === id);
  if (!p) return showList();
  setTab("home");
  back.hidden = false;
  barTitle.textContent = "";
  document.title = p.title + " | " + BLOG_NAME;
  app.innerHTML = `
    <article class="post">
      <span class="tag">${p.tag}</span>
      <h1>${p.title}</h1>
      <span class="date">${p.date}</span>
      ${p.content}
      <button id="share" class="button share-btn">Share this post</button>
    </article>
  `;
  document.getElementById("share").addEventListener("click", () => sharePost(p));
  window.scrollTo(0, 0);
}

function showAbout() {
  setTab("about");
  back.hidden = true;
  barTitle.textContent = "About";
  document.title = "About | " + BLOG_NAME;
  app.innerHTML = `
    <h1 class="large-title">About</h1>
    <p class="subtitle">Who we are</p>
    <div class="about-card">
      <h3>The blog</h3>
      <p>${about.intro}</p>
    </div>
    <div class="about-card">
      <h3>The writer</h3>
      <p>${about.author}</p>
    </div>
    <a class="button" href="${about.contactLink}">${about.contactText}</a>
  `;
  window.scrollTo(0, 0);
}

function route() {
  const id = location.hash.replace("#", "");
  if (id === "about") return showAbout();
  id ? showPost(id) : showList();
}

back.addEventListener("click", () => { location.hash = ""; });
window.addEventListener("hashchange", route);
route();
