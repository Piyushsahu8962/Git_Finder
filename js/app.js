const userImgEl = document.querySelector(".user_img");
const userNameEl = document.querySelector(".user_name h1");
const followersEl = document.querySelector(".followers_ span");
const followingEl = document.querySelector(".follow_ span");
const repoDetailsEl = document.querySelector(".repo_details");
const btnSubmit = document.querySelector(".btn_submit");
const inputEl = document.querySelector(".input_user");

let currentUser = '';
let controller = null; // to cancel in-flight requests when user searches again

function setProfileSkeleton() {
  userImgEl.innerHTML = "";
  userNameEl.textContent = "";
  followersEl.textContent = "—";
  followingEl.textContent = "—";
  repoDetailsEl.innerHTML = "";
}

function renderNoRepos() {
  repoDetailsEl.innerHTML = `
    <div class="item_">
      <div class="repo_name">No Repo Found</div>
    </div>`;
}

function renderRepos(repos) {
  if (!Array.isArray(repos) || repos.length === 0) {
    renderNoRepos();
    return;
  }

  const topSix = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6);

  repoDetailsEl.innerHTML = topSix.map(item => `
    <div class="item_">
      <div class="repo_name">
        <a href="${item.html_url}" target="_blank" rel="noopener noreferrer">
          ${item.name}
        </a>
      </div>
      <div class="repo_details_">
        <div class="info_ star" title="Stars">
          <i class="fa-solid fa-star"></i>
          ${item.stargazers_count}
        </div>
        <div class="info_ fork" title="Forks">
          <p><i class="fa-solid fa-code-branch"></i> ${item.forks_count}</p>
        </div>
        <div class="info_ size" title="Approx repo size (KB)">
          <p><i class="fa-regular fa-file"></i> ${item.size} KB</p>
        </div>
      </div>
    </div>
  `).join("");
}

async function fetchUserAndRepos(username) {
  // cancel previous in-flight fetches if any
  if (controller) controller.abort();
  controller = new AbortController();
  const { signal } = controller;

  setProfileSkeleton();

  const userURL = `https://api.github.com/users/${encodeURIComponent(username)}`;
  const reposURL = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(userURL, { signal }),
      fetch(reposURL, { signal })
    ]);

    if (!userRes.ok) {
      if (userRes.status === 404) {
        alert("User not found");
        renderNoRepos();
        return;
      }
      throw new Error(`Profile error: ${userRes.status} ${userRes.statusText}`);
    }

    const user = await userRes.json();
    const repos = reposRes.ok ? await reposRes.json() : [];
    console.log(repos);

    userImgEl.innerHTML = `<img src="${user.avatar_url}" alt="${user.login}'s avatar">`;
    userNameEl.textContent = user.login ?? username;
    followersEl.textContent = Number(user.followers).toLocaleString();
    followingEl.textContent = Number(user.following).toLocaleString();

    renderRepos(repos);

  } catch (err) {
    if (err.name === "AbortError") return; // user typed again; safe to ignore
    console.error(err);
    alert("Something went wrong fetching data. Please try again.");
  }
}

function handleSubmit() {
  const raw = inputEl.value.trim();
  if (!raw) {
    alert("Please enter GitHub username");
    inputEl.value = "";
    inputEl.focus();
    return;
  }
  const cleaned = raw.replace(/\s+/g, ""); // usernames don’t have spaces
  currentUser = cleaned;
  fetchUserAndRepos(currentUser);
  inputEl.value = "";
  inputEl.focus();
}

btnSubmit.addEventListener("click", handleSubmit);
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSubmit();
});
