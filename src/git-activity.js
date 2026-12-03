
const GITHUB_API =
    "https://api.github.com/repos/litewaver/litewaver.github.io/commits?sha=main&per_page=10";

const commitList = document.getElementById("git-commit-list");

const statusText = document.getElementById("git-status-text");

const statusDot = document.getElementById("git-status-dot");

const refreshButton = document.getElementById("git-refresh");

const lastUpdated = document.getElementById("git-last-updated");

function timeAgo(dateString) {

    const date = new Date(dateString);

    const now = new Date();

    const seconds = Math.floor(
        (now - date) / 1000
    );

    if (seconds < 60) {
        return "Just now";
    }

    const minutes = Math.floor(seconds / 60);

    if (minutes < 60) {
        return `${minutes} minutes ago`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
        return `${hours} hours ago`;
    }

    const days = Math.floor(hours / 24);

    if (days === 1) {
        return "Yesterday";
    }

    return `${days} days ago`;

}

function renderCommits(commits) {

    commitList.replaceChildren();

    commits.forEach(commit => {

        const card = document.createElement("article");

        card.className = "git-commit-card";

        const icon = document.createElement("div");

        icon.className = "git-commit-icon";

        icon.textContent = "↗";

        const content = document.createElement("div");

        content.className = "git-commit-content";

        const message = document.createElement("h3");

        message.className = "git-commit-message";

        message.textContent =
            commit.commit.message.split("\n")[0];

        const meta = document.createElement("p");

        meta.className = "git-commit-meta";

        const author =
            commit.author?.login ||
            commit.commit.author.name;

        meta.textContent =
            `${author} · ${timeAgo(commit.commit.author.date)}`;

        const branch = document.createElement("p");

        branch.className = "git-commit-branch";

        branch.textContent = "Branch: main";

        const link = document.createElement("a");

        link.className = "git-commit-link";

        link.href = commit.html_url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.textContent = "View commit ↗";

        content.appendChild(message);

        content.appendChild(meta);

        content.appendChild(branch);

        content.appendChild(link);

        card.appendChild(icon);

        card.appendChild(content);

        commitList.appendChild(card);

    });

}

async function fetchGitActivity() {

    try {

        statusText.textContent = "SYNCING WITH GITHUB";

        refreshButton.disabled = true;

        const response = await fetch(GITHUB_API);

        if (!response.ok) {
            throw new Error("GitHub API request failed");
        }

        const commits = await response.json();

        if (!Array.isArray(commits)) {
            throw new Error("Unexpected API response");
        }

        renderCommits(commits);

        statusText.textContent = "REPOSITORY CONNECTED";

        statusDot.classList.remove("git-offline");

        lastUpdated.textContent =
            `Last synced: ${new Date().toLocaleTimeString()}`;

    } catch (error) {

        console.error("GitHub activity error:", error);

        statusText.textContent = "CONNECTION ERROR";

        statusDot.classList.add("git-offline");

        commitList.innerHTML =
            '<p class="git-error">Unable to load GitHub activity. Please try again.</p>';

    } finally {

        refreshButton.disabled = false;

    }

}

refreshButton.addEventListener("click", fetchGitActivity);

fetchGitActivity();

setInterval(fetchGitActivity, 60000);
