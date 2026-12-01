import { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, View, Text, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ui } from '../utils/styles';
import { useLanguage } from '../utils/LanguageContext';

const VERSION_MODAL = 'v6';

export default function UpdatesModal({ consentReady }) {
    const [visible, setVisible] = useState(false);
    const { language } = useLanguage();
    const welcomeTitle = language.t("_updateTitle");

    useEffect(() => {
        if (!consentReady) return;
        let cancelled = false;
        const checkIfSeen = async () => {
            const visto = await AsyncStorage.getItem('modalUpdatesVersion');
            if (!cancelled && visto !== VERSION_MODAL) {
                setVisible(true);
            }
        };
        checkIfSeen();
        return () => { cancelled = true; };
    }, [consentReady]);

    const closeModal = async () => {
        setVisible(false);
        await AsyncStorage.setItem('modalUpdatesVersion', VERSION_MODAL);
    };

    return (
        <Modal visible={visible && consentReady} transparent animationType="fade" onRequestClose={closeModal}>
            <View style={styles.overlay}>
                <ScrollView style={styles.modal} contentContainerStyle={styles.modalContent}>
                    <View style={styles.decoration} pointerEvents="none">
                        <View style={styles.garland} />
                        <View style={[styles.ornament, styles.ornamentLeft]} />
                        <View style={[styles.ornament, styles.ornamentCenter]} />
                        <View style={[styles.ornament, styles.ornamentRight]} />
                        <Text style={[styles.snowflake, styles.snowflakeLeft]}>✦</Text>
                        <Text style={[styles.snowflake, styles.snowflakeRight]}>❄</Text>
                        <View style={styles.treeBadge}>
                            <Text style={styles.treeIcon}>🎄</Text>
                        </View>
                    </View>

                    <Text style={[ui.h2, styles.title]}>{welcomeTitle}</Text>
                    <View style={styles.divider} />
                    <View style={styles.featureList}>
                        <Text style={[ui.text, styles.body]}>{language.t("_updateList1")}</Text>
                        <Text style={[ui.text, styles.body]}>{language.t("_updateList2")}</Text>
                        <Text style={[ui.text, styles.body]}>{language.t("_updateList3")}</Text>
                    </View>
                    <Pressable accessibilityRole="button" onPress={closeModal} style={styles.button}>
                        <Text style={styles.buttonText}>{language.t("_updateButton")}</Text>
                    </Pressable>
                </ScrollView>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(12,38,31,0.86)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modal: {
        backgroundColor: '#FFF9EE',
        borderRadius: 24,
        borderColor: '#D5A843',
        borderWidth: 2,
        width: '88%',
        maxWidth: 440,
        maxHeight: '78%',
        flexGrow: 0,
        flexShrink: 1,
    },
    modalContent: {
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 24,
        gap: 13,
    },
    decoration: {
        height: 74,
        marginBottom: 2,
        position: 'relative',
    },
    garland: {
        position: 'absolute',
        top: 10,
        left: 18,
        right: 18,
        height: 18,
        borderBottomWidth: 4,
        borderBottomColor: '#245B45',
        borderBottomLeftRadius: 90,
        borderBottomRightRadius: 90,
        transform: [{ rotate: '-1deg' }],
    },
    ornament: {
        position: 'absolute',
        top: 27,
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#B53A3A',
        borderWidth: 2,
        borderColor: '#D5A843',
    },
    ornamentLeft: {
        left: 52,
    },
    ornamentCenter: {
        left: '50%',
        marginLeft: -6,
        backgroundColor: '#D5A843',
        borderColor: '#B53A3A',
    },
    ornamentRight: {
        right: 52,
    },
    snowflake: {
        position: 'absolute',
        color: '#D5A843',
        fontSize: 20,
    },
    snowflakeLeft: {
        top: 42,
        left: 6,
    },
    snowflakeRight: {
        top: 38,
        right: 5,
        color: '#87AFA0',
    },
    treeBadge: {
        position: 'absolute',
        left: '50%',
        bottom: 0,
        width: 58,
        height: 58,
        marginLeft: -29,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 29,
        backgroundColor: '#F3E4BF',
        borderWidth: 2,
        borderColor: '#D5A843',
    },
    treeIcon: {
        fontSize: 34,
    },
    title: {
        color: '#163F32',
        textAlign: 'center',
        lineHeight: 29,
    },
    divider: {
        height: 1,
        marginHorizontal: 20,
        backgroundColor: '#DFCDAA',
    },
    featureList: {
        gap: 11,
    },
    body: {
        color: '#3D403B',
        lineHeight: 21,
    },
    button: {
        alignItems: 'center',
        backgroundColor: '#A52F35',
        borderRadius: 16,
        marginTop: 4,
        paddingHorizontal: 18,
        paddingVertical: 13,
    },
    buttonText: {
        color: '#FFF9EE',
        fontFamily: 'ancizar-bold',
        fontSize: 18,
    },
});
