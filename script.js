// ADD YOUR POSTS HERE. Newest first.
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
  }
];

const BLOG_NAME = "Trending Topic";

const app = document.getElementById("app");
const back = document.getElementById("back");
const barTitle = document.getElementById("bar-title");

function showList() {
  back.hidden = true;
  barTitle.textContent = BLOG_NAME;
  document.title = BLOG_NAME;
  app.innerHTML = `
    <h1 class="large-title">${BLOG_NAME}</h1>
    <p class="subtitle">What's trending now</p>
    ${posts.map(p => `
      <article class="card" onclick="location.hash='${p.id}'">
        <span class="tag">${p.tag}</span>
        <h2>${p.title}</h2>
        <p>${p.excerpt}</p>
        <span class="date">${p.date}</span>
      </article>
    `).join("")}
  `;
  window.scrollTo(0, 0);
}

function showPost(id) {
  const p = posts.find(x => x.id === id);
  if (!p) return showList();
  back.hidden = false;
  barTitle.textContent = "";
  document.title = p.title + " | " + BLOG_NAME;
  app.innerHTML = `
    <article class="post">
      <span class="tag">${p.tag}</span>
      <h1>${p.title}</h1>
      <span class="date">${p.date}</span>
      ${p.content}
    </article>
  `;
  window.scrollTo(0, 0);
}

function route() {
  const id = location.hash.replace("#", "");
  id ? showPost(id) : showList();
}

back.addEventListener("click", () => { location.hash = ""; });
window.addEventListener("hashchange", route);
route();
