import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { useLanguage } from "../utils/LanguageContext";
import { toSentenceCase } from "../utils/text-format";

function ChristmasNewIcon() {
    return (
        <Svg width="17" height="17" viewBox="0 0 18 18" fill="none">
            <Path d="m9 1.1.8 1.6 1.8.3-1.3 1.3.3 1.8L9 5.3 7.4 6.1l.3-1.8L6.4 3l1.8-.3L9 1.1Z" fill="#F2CF72" />
            <Path d="M9 4.2 6.4 7.6h1.4l-2.7 3.5h1.5L4.2 14h9.6l-2.4-2.9h1.5l-2.7-3.5h1.4L9 4.2Z" fill="#2F7A56" stroke="#D8B85A" strokeWidth=".7" strokeLinejoin="round" />
            <Rect x="8" y="13.7" width="2" height="2.3" rx=".4" fill="#9A5A36" />
            <Circle cx="7.2" cy="9.3" r=".75" fill="#D84B4B" />
            <Circle cx="10.4" cy="11.5" r=".75" fill="#F2CF72" />
            <Circle cx="9.6" cy="7.2" r=".65" fill="#FFF4E2" />
        </Svg>
    );
}

export default function ChristmasNewBadge() {
    const { language } = useLanguage();

    return (
        <View style={styles.badge} pointerEvents="none">
            <ChristmasNewIcon />
            <Text style={styles.text}>
                {toSentenceCase(language.t("_newBadge"), language._locale)}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        position: "absolute",
        top: 12,
        left: 12,
        minHeight: 32,
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        paddingLeft: 8,
        paddingRight: 11,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "rgba(242, 207, 114, 0.85)",
        backgroundColor: "rgba(23, 76, 58, 0.95)",
        elevation: 4,
        shadowColor: "#102F25",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    text: {
        color: "#FFF8E8",
        fontFamily: "ancizar-bold",
        fontSize: 10,
        letterSpacing: 1,
    },
});
