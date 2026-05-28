const loading = document.getElementById("loading");
const input = document.getElementById("input");
const searchButton = document.getElementById("search-btn");
const avatar = document.getElementById("avatar");
const nameElement = document.getElementById("name");
const usernameElement = document.getElementById("user");
const bioElement = document.getElementById("bio");
const dateElement = document.getElementById("date");
const reposElement = document.getElementById("repos");
const followersElement = document.getElementById("followers");
const followingElement = document.getElementById("following");
const locationElement = document.getElementById("location");
const twitterElement = document.getElementById("twitter");
const companyElement = document.getElementById("company");
const pageElement = document.getElementById("page");
const errorMessage = document.querySelector(".error");
/*seach functionality*/
searchButton.addEventListener("click", () => {
    const username = input.value.trim();
    if (!username) return;
    loading.classList.remove("hidden");
    errorMessage.style.opacity = "0";
    fetch(`https://api.github.com/users/${username}`)
    .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
    })
    .then((data) => {
        loading.classList.add("hidden");
        avatar.src = data.avatar_url;
        nameElement.textContent = data.name || data.login;
        usernameElement.textContent = `@${data.login}`;
        bioElement.textContent = data.bio || "No bio available.";
        dateElement.textContent = "Joined " + formatDate(data.created_at);
        reposElement.textContent = data.public_repos;
        followersElement.textContent = data.followers;
        followingElement.textContent = data.following;
        locationElement.textContent = data.location || "Not specified";
        twitterElement.textContent =data.twitter_username || "Not specified";
        companyElement.textContent = data.company || "Not specified";
        /*for blog links*/
        if (data.blog) {
            pageElement.textContent = data.blog;
            pageElement.href = data.blog;
        }
        else{
        pageElement.textContent = "Not Available";
        pageElement.removeAttribute("href");
      }
      /*for fetching repositories*/
      return fetch(data.repos_url);
    })
    .then((res) => res.json())
    .then((repos) => displayRepos(repos))
    .catch(() => {
        loading.classList.add("hidden");
        errorMessage.textContent = "User Not Found";
        errorMessage.style.opacity = "1";
    });
});
/*for the data format*/
function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString("en-GB", {day: "2-digit",month: "short",year: "numeric"});
}
/*for displaying repositories*/
function displayRepos(repos) {
    const repoContainer = document.getElementById("repos-container");
    repoContainer.innerHTML = "<h3>Top Repositories</h3>";
    repos.slice(0, 5).forEach((repo) => {
        const link = document.createElement("a");
        link.href = repo.html_url;
        link.target = "_blank";
        link.textContent = repo.name;
        repoContainer.appendChild(link);
    });
}
/*for dark mode button*/
const themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeBtn.innerHTML = isDark
    ? `<i class="ri-sun-line"></i>`
    : `<i class="ri-moon-line"></i>`;
})
/*for the reset button*/
const resetBtn = document.getElementById("reset-btn");
resetBtn.addEventListener("click", () => {
    input.value = "";
    avatar.src = "./assets/avatar-placeholder.png";
    nameElement.textContent = "";
    usernameElement.textContent = "";
    bioElement.textContent = "";
    dateElement.textContent = "";
    reposElement.textContent = "";
    followersElement.textContent = "";
    followingElement.textContent = "";
    locationElement.textContent = "";
    twitterElement.textContent = "";
    companyElement.textContent = "";
    pageElement.textContent = "";
    document.getElementById("repos-container").innerHTML = "";
    errorMessage.textContent = "";
});