export async function getCurrentTab() {
	let queryOptions = { active: true, currentWindow: true };
	let [tab] = await chrome.tabs.query(queryOptions);
	return tab;
}

export function handleNotYouTubeTab() {
	const contentContainer = document.getElementById("content-container");

	contentContainer.innerHTML = "";

	const notYouTubeContainer = document.createElement("div");
	notYouTubeContainer.className = "not-youtube-container";

	const notYouTubeContent = document.createElement("h1");
	notYouTubeContent.className = "not-youtube-content";
	notYouTubeContent.innerText =
		"This is not a YouTube video tab! Please select a valid one.";
	notYouTubeContainer.appendChild(notYouTubeContent);

	contentContainer.appendChild(notYouTubeContainer);
}
