import { Platform } from "react-native";
import { getAnalytics, logEvent, logScreenView } from "@react-native-firebase/analytics";

// Analytics must never interrupt navigation or access to a rewarded guide.
function send(operation) {
    if (Platform.OS !== "android" && Platform.OS !== "ios") return;

    try {
        Promise.resolve(operation(getAnalytics())).catch((error) => {
            if (__DEV__) console.warn("Firebase Analytics:", error);
        });
    } catch (error) {
        if (__DEV__) console.warn("Firebase Analytics:", error);
    }
}

export function trackScreen(pathname) {
    const screenName = pathname === "/" ? "home" : pathname.replace(/^\//, "").replace(/\//g, "_");
    if (!screenName) return;

    send((analytics) => logScreenView(analytics, {
        screen_name: screenName,
        screen_class: screenName,
    }));
}

export function trackTutorialEvent(name, guideId, extra = {}) {
    const [categoryId, tutorialId] = String(guideId).split("/");
    if (!categoryId || !tutorialId) return;

    send((analytics) => logEvent(analytics, name, {
        category_id: categoryId,
        tutorial_id: guideId,
        ...extra,
    }));
}
