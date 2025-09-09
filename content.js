chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
	const video = document.getElementsByClassName(
		"video-stream html5-main-video"
	)[0];

	if (message.action === "GET_PLAYBACK_RATE") {
		sendResponse({ playbackRate: video?.playbackRate || 1 });
	}

	if (message.action === "SET_PLAYBACK_RATE" && video) {
		video.playbackRate = message.value;
	}

	return true;
});
