const preview = document.querySelector(".tablet");
const screenshot = preview.querySelector("img");
const views = document.querySelectorAll(".views a");

for (const view of views) {
  view.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const link of views) link.removeAttribute("aria-current");
    view.setAttribute("aria-current", "true");
    screenshot.src = preview.href = view.href;
    screenshot.alt = view.dataset.alt;
  });
}

// The links themselves always use GitHub's stable redirects, even if the API is rate-limited.
async function checkAvailability() {
  const status = document.getElementById("status");
  const releases = "https://github.com/tishinanton/star-citizen-hud-releases/releases";
  const installer = document.getElementById("installer");
  const checksum = document.getElementById("checksum");

  try {
    const response = await fetch("https://api.github.com/repos/tishinanton/star-citizen-hud-releases/releases/latest", {
      credentials: "omit",
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok && response.status !== 404) throw new Error(`GitHub returned ${response.status}`);
    const release = response.ok ? await response.json() : null;
    const available = release && !release.prerelease && !release.draft && [installer, checksum].every(
      (link) => release.assets.some((asset) => asset.state === "uploaded" && asset.name === link.pathname.split("/").pop())
    );
    if (available) return;

    installer.href = releases;
    installer.textContent = "View GitHub releases";
    checksum.href = releases;
    document.getElementById("notes").remove();
    status.textContent = "The stable Windows download and checksum aren’t available yet.";
  } catch {
    status.textContent = "Couldn’t check availability. If a download is missing, see GitHub Releases.";
    const notes = document.getElementById("notes");
    notes.href = releases;
    notes.textContent = "GitHub Releases";
  }
}

checkAvailability();
