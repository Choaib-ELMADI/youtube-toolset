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
	const speedButtons = Array.from(
		document.getElementsByClassName("speed-button")
	);
	const hideTimelineBtn = document.getElementById("hide-timeline");
	const showTimelineBtn = document.getElementById("show-timeline");
	const hidePopupsBtn = document.getElementById("hide-popups");
	const showPopupsBtn = document.getElementById("show-popups");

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

	speedButtons.forEach((button) => {
		chrome.tabs.sendMessage(
			currentTab.id,
			{ action: "GET_PLAYBACK_RATE" },
			(response) => {
				if (response?.playbackRate === parseFloat(button.dataset.speed)) {
					button.classList.add("active");
				}
			}
		);

		button.addEventListener("click", () => {
			chrome.tabs.sendMessage(currentTab.id, {
				action: "SET_PLAYBACK_RATE",
				value: parseFloat(button.dataset.speed),
			});

			speedButtons.forEach((button) => button.classList.remove("active"));
			button.classList.add("active");
		});
	});

	chrome.tabs.sendMessage(
		currentTab.id,
		{ action: "GET_TIMELINE_STATUS" },
		(response) => {
			if (response?.timelineStatus === false) {
				hideTimelineBtn.classList.add("active");
				showTimelineBtn.classList.remove("active");
			} else {
				hideTimelineBtn.classList.remove("active");
				showTimelineBtn.classList.add("active");
			}
		}
	);

	hideTimelineBtn.addEventListener("click", () => {
		chrome.tabs.sendMessage(currentTab.id, {
			action: "HIDE_TIMELINE",
		});
		hideTimelineBtn.classList.add("active");
		showTimelineBtn.classList.remove("active");
	});
	showTimelineBtn.addEventListener("click", () => {
		chrome.tabs.sendMessage(currentTab.id, {
			action: "SHOW_TIMELINE",
		});
		hideTimelineBtn.classList.remove("active");
		showTimelineBtn.classList.add("active");
	});

	chrome.tabs.sendMessage(
		currentTab.id,
		{ action: "GET_POPUPS_STATUS" },
		(response) => {
			if (response?.popupsStatus === false) {
				hidePopupsBtn.classList.add("active");
				showPopupsBtn.classList.remove("active");
			} else {
				hidePopupsBtn.classList.remove("active");
				showPopupsBtn.classList.add("active");
			}
		}
	);

	hidePopupsBtn.addEventListener("click", () => {
		chrome.tabs.sendMessage(currentTab.id, {
			action: "HIDE_POPUPS",
		});
		hidePopupsBtn.classList.add("active");
		showPopupsBtn.classList.remove("active");
	});
	showPopupsBtn.addEventListener("click", () => {
		chrome.tabs.sendMessage(currentTab.id, {
			action: "SHOW_POPUPS",
		});
		hidePopupsBtn.classList.remove("active");
		showPopupsBtn.classList.add("active");
	});
});
