chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
	const video = document.getElementsByClassName(
		"video-stream html5-main-video"
	)[0];
	const ytpChromeBottom = document.querySelector(".ytp-chrome-bottom");
	const ytpGradientBottom = document.querySelector(".ytp-gradient-bottom");
	const ytpChromeTop = document.querySelector(".ytp-chrome-top");
	const ytpGradientTop = document.querySelector(".ytp-gradient-top");
	const endScreenPopups = Array.from(
		document.getElementsByClassName("ytp-ce-element")
	);

	if (message.action === "GET_PLAYBACK_RATE") {
		sendResponse({ playbackRate: video?.playbackRate || 1 });
	}

	if (message.action === "SET_PLAYBACK_RATE" && video) {
		video.playbackRate = message.value;
	}

	if (message.action === "GET_TIMELINE_STATUS") {
		sendResponse({
			timelineStatus:
				ytpChromeBottom.style.display === "none" ||
				ytpGradientBottom.style.display === "none" ||
				ytpChromeTop.style.display === "none" ||
				ytpGradientTop.style.display === "none"
					? false
					: true,
		});
	}

	if (message.action === "HIDE_TIMELINE") {
		if (ytpChromeBottom) {
			ytpChromeBottom.style.display = "none";
		}

		if (ytpGradientBottom) {
			ytpGradientBottom.style.display = "none";
		}

		if (ytpChromeTop) {
			ytpChromeTop.style.display = "none";
		}

		if (ytpGradientTop) {
			ytpGradientTop.style.display = "none";
		}
	}

	if (message.action === "SHOW_TIMELINE") {
		if (ytpChromeBottom) {
			ytpChromeBottom.style.display = "";
		}

		if (ytpGradientBottom) {
			ytpGradientBottom.style.display = "";
		}

		if (ytpChromeTop) {
			ytpChromeTop.style.display = "";
		}

		if (ytpGradientTop) {
			ytpGradientTop.style.display = "";
		}
	}

	if (message.action === "GET_POPUPS_STATUS") {
		if (endScreenPopups.length > 0) {
			sendResponse({
				popupsStatus:
					endScreenPopups[0].style.display === "none" ? false : true,
			});
		}
	}

	if (message.action === "HIDE_POPUPS") {
		if (endScreenPopups.length > 0) {
			endScreenPopups.forEach((element) => {
				element.style.display = "none";
			});
		}
	}

	if (message.action === "SHOW_POPUPS") {
		if (endScreenPopups.length > 0) {
			endScreenPopups.forEach((element) => {
				element.style.display = "";
			});
		}
	}

	return true;
});
