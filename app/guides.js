import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Stack, router } from "expo-router";
import { Image } from "expo-image";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import Header from "../src/layout/header";
import BottomNav from "../src/layout/BottomNav";
import { useLanguage } from "../src/utils/LanguageContext";
import { colors, ui } from "../src/utils/styles";
import { getGuideCopy, getGuideLabel, guideCategories } from "../src/utils/guides-data";
import { toSentenceCase } from "../src/utils/text-format";

function ArrowIcon() {
    return (
        <Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={colors.white} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <Path d="M9 18l6-6-6-6" />
        </Svg>
    );
}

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

export default function Guides() {
    const { language } = useLanguage();
    const copy = getGuideCopy(language._locale);

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ header: () => <Header /> }} />

            <View style={styles.headerArea}>
                <Text style={ui.h2}>{copy.chooseCategory}</Text>
            </View>

            <FlatList
                data={guideCategories}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    const count = item.designs.length;
                    return (
                        <View style={styles.cardWrapper}>
                            <Pressable
                                style={styles.card}
                                accessibilityRole="button"
                                accessibilityLabel={item.id === "halloween"
                                    ? language.t("_halloweenTitle")
                                    : item.id === "navidad"
                                        ? language.t("_christmasTitle")
                                        : getGuideLabel(item.title, language._locale)}
                                onPress={() => router.push({
                                    pathname: "/guide-designs",
                                    params: { category: item.id },
                                })}
                            >
                                <Image source={item.cover} style={styles.image} contentFit="cover" transition={500} />
                                <View style={styles.overlay} />
                                {item.id === "navidad" && (
                                    <View style={styles.christmasNewBadge}>
                                        <ChristmasNewIcon />
                                        <Text style={styles.christmasNewBadgeText}>
                                            {toSentenceCase(language.t("_newBadge"), language._locale)}
                                        </Text>
                                    </View>
                                )}
                                <View style={styles.cardContent}>
                                    <Text style={styles.cardTitle}>
                                        {item.id === "halloween"
                                            ? language.t("_halloweenTitle")
                                            : item.id === "navidad"
                                                ? language.t("_christmasTitle")
                                                : getGuideLabel(item.title, language._locale)}
                                    </Text>
                                    <View style={styles.metaRow}>
                                        <Text style={styles.cardMeta}>
                                            {count} {count === 1 ? copy.design : copy.designs}
                                        </Text>
                                        <View style={styles.arrowCircle}>
                                            <ArrowIcon />
                                        </View>
                                    </View>
                                </View>
                            </Pressable>
                        </View>
                    );
                }}
                ListEmptyComponent={(
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyStateText}>{copy.noFilteredGuides}</Text>
                    </View>
                )}
            />

            <BottomNav activeTab="guides" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    headerArea: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 10,
        gap: 3,
    },
    listContent: {
        paddingHorizontal: 12,
        paddingBottom: 24,
    },
    emptyState: {
        marginHorizontal: 8,
        marginTop: 10,
        paddingHorizontal: 24,
        paddingVertical: 32,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.cardBorder,
        backgroundColor: colors.cardBg,
    },
    emptyStateText: {
        color: colors.textMuted,
        fontFamily: "ancizar-medium",
        fontSize: 15,
        lineHeight: 21,
        textAlign: "center",
    },
    cardWrapper: {
        flex: 1,
        height: 230,
        padding: 6,
    },
    card: {
        flex: 1,
        borderRadius: 18,
        overflow: "hidden",
        backgroundColor: colors.cardBg,
        elevation: 3,
        shadowColor: colors.textDark,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    image: {
        width: "100%",
        height: "100%",
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(44, 34, 30, 0.28)",
    },
    christmasNewBadge: {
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
    christmasNewBadgeText: {
        color: "#FFF8E8",
        fontFamily: "ancizar-bold",
        fontSize: 10,
        letterSpacing: 1,
    },
    cardContent: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        padding: 14,
        backgroundColor: "rgba(44, 34, 30, 0.48)",
    },
    cardTitle: {
        color: colors.white,
        fontFamily: "ancizar-bold",
        fontSize: 18,
        marginBottom: 7,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    cardMeta: {
        color: "rgba(255,255,255,0.88)",
        fontFamily: "ancizar-medium",
        fontSize: 12,
    },
    arrowCircle: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: "rgba(255,255,255,0.18)",
        alignItems: "center",
        justifyContent: "center",
    },
});
