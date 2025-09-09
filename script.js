import { getCurrentTab, handleNotYouTubeTab } from "./utils.js";

document.addEventListener("DOMContentLoaded", async () => {
	const thumbnailContainerTopLink = document.getElementById(
		"thumbnail-container-top-link"
	);
	const thumbnailContainerLink = document.getElementById(
		"thumbnail-container-link"
	);
	const thumbnailContainerLinkImg = document.getElementById(
		"thumbnail-container-link-img"
	);

	// .- -- --- //

	let currentTab = "";
	let currentVideoId = "";

	// .- -- --- //

	currentTab = await getCurrentTab();
	if (!currentTab.url || !currentTab.url.includes("youtube.com/watch")) {
		handleNotYouTubeTab();
		return;
	}

	const url = new URL(currentTab.url);
	currentVideoId = url.searchParams.get("v");
	thumbnailContainerTopLink.href = `https://i.ytimg.com/vi/${currentVideoId}/maxresdefault.jpg`;
	thumbnailContainerLink.href = `https://i.ytimg.com/vi/${currentVideoId}/maxresdefault.jpg`;
	thumbnailContainerLinkImg.src = `https://i.ytimg.com/vi/${currentVideoId}/maxresdefault.jpg`;
});
