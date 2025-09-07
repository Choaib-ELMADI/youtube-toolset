import { getCurrentTab, handleNotYouTubeTab } from "./utils.js";

document.addEventListener("DOMContentLoaded", async () => {
	// .- -- --- //

	let currentTab = "";

	// .- -- --- //

	currentTab = await getCurrentTab();
	if (!currentTab.url || !currentTab.url.includes("youtube.com/watch")) {
		handleNotYouTubeTab();
		return;
	}
});
