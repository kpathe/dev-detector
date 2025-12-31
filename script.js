const input = document.querySelector("#username");
const button = document.querySelector("#searchBtn");
const profile = document.querySelector("#profile");
const recentSearch = document.querySelector("#recentSearch");
const errorDiv = document.querySelector("#errorMsg");

recentSearch.innerText += localStorage.getItem("lastSearchedUser") || " None";

function dateFormatter(isoString) {
  const date = new Date(isoString);
  return date.toDateString();
}

button.addEventListener("click", fetchUserData);

input.addEventListener("keypress", (e) => {
  if (e.key == "Enter") {
    fetchUserData();
  }
});

async function fetchUserData() {
  const username = input.value.trim();

  if (!username) return;

  // clear input and focus for better UX
  input.value = "";
  input.focus();

  profile.innerHTML = "";
  errorDiv.style.display = "none";

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    const data = await response.json();

    if (!response.ok) {
      console.log("User not found");
      errorDiv.innerHTML = "User not found";
      errorDiv.style.display = "block";
    } else {
      localStorage.setItem("lastSearchedUser", username);

      console.log("Success");
      const dateJoined = dateFormatter(data.created_at);

      // Slightly adjusted HTML structure inside JS to fit the new CSS Grid
      profile.innerHTML = `
            <div class="profile-header">
                <img src="${data.avatar_url}">
                <div>
                    <h2 style="margin:0; font-size:1.2rem; color: white;">${
                      data.name || "Not available"
                    }</h2>
                    <p style="color: var(--accent);">@${
                      data.login || "unknown"
                    }</p>
                    <p style="font-size: 0.8rem">Joined ${dateJoined}</p>
                </div>
            </div>
            
            <p>${data.bio ? data.bio : "This profile has no bio"}</p>
            
            <div class="stats-grid">
                <div class="stat-item">Repos <br><span class="stat-value">${
                  data.public_repos
                }</span></div>
                <div class="stat-item">Followers <br><span class="stat-value">${
                  data.followers
                }</span></div>
                <div class="stat-item">Twitter <br><span class="stat-value">${
                  data.twitter_username || "Not Available"
                }</span></div>
            </div>
            `;

      recentSearch.style.display = "none";
    }
  } catch (error) {
    console.log("Something went wrong while fetching userdetails", error);
  }
}
