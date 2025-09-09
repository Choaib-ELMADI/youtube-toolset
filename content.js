chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
	const video = document.getElementsByClassName(
		"video-stream html5-main-video"
	)[0];
	const ytpChromeBottom = document.querySelector(".ytp-chrome-bottom");
	const ytpGradientBottom = document.querySelector(".ytp-gradient-bottom");

	if (message.action === "GET_PLAYBACK_RATE") {
		sendResponse({ playbackRate: video?.playbackRate || 1 });
	}

	if (message.action === "SET_PLAYBACK_RATE" && video) {
		video.playbackRate = message.value;
	}

	if (message.action === "HIDE_TIMELINE") {
		if (ytpChromeBottom) {
			ytpChromeBottom.style.display = "none";
		}

		if (ytpGradientBottom) {
			ytpGradientBottom.style.display = "none";
		}
	}

	if (message.action === "SHOW_TIMELINE") {
		if (ytpChromeBottom) {
			ytpChromeBottom.style.display = "";
		}

		if (ytpGradientBottom) {
			ytpGradientBottom.style.display = "";
		}
	}

	return true;
});
