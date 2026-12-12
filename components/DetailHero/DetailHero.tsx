import React from "react";
import { View, Text, ImageBackground, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTranslation } from "react-i18next";
import { useStyles } from "./styles";
import { IDetailHeroProps } from "./types";
import DetailHeroCover from "./DetailHeroCover";
import ExpandableText from "@/components/ExpandableText";
import { useThemeColors } from "@/context/ThemeContext";

export default function DetailHero({
    bannerImageUri,
    cover,
    title,
    titleRight,
    subtitle,
    stats,
    actions,
    description,
    descriptionNumberOfLines = 2,
    children,
    style,
    testID,
}: IDetailHeroProps) {
    const styles = useStyles();
    const colors = useThemeColors();
    const { t } = useTranslation();
    const { width: windowWidth } = useWindowDimensions();
    const isSmallScreen = windowWidth < 380;
    const posterWidth = isSmallScreen ? 106 : 120;
    const contentGap = isSmallScreen ? 12 : 16;

    return (
        <View style={style} testID={testID}>
            <View style={styles.heroBanner}>
                {bannerImageUri ? (
                    <ImageBackground style={styles.bannerBackgroundImg} source={{ uri: bannerImageUri }}>
                        <LinearGradient
                            colors={["transparent", colors.heroGradientMid, colors.background]}
                            style={styles.bannerGradient}
                        />
                    </ImageBackground>
                ) : (
                    <View style={[styles.bannerBackgroundImg, { backgroundColor: colors.surface }]}>
                        <LinearGradient
                            colors={["transparent", colors.heroGradientMid, colors.background]}
                            style={styles.bannerGradient}
                        />
                    </View>
                )}

                <View style={[styles.bannerContent, { gap: contentGap }]}>
                    <View style={[styles.posterWrapper, { width: posterWidth }]}>{cover}</View>

                    <View style={styles.infoContainer}>
                        <View style={styles.titleWrapper}>
                            {typeof title === "string" ? (
                                <Text style={styles.title} numberOfLines={2}>
                                    {title}
                                </Text>
                            ) : (
                                title
                            )}
                            {titleRight ? (
                                typeof titleRight === "string" ? (
                                    <Text style={styles.titleRight}>{titleRight}</Text>
                                ) : (
                                    titleRight
                                )
                            ) : null}
                        </View>

                        {subtitle ? <View style={styles.subtitleWrapper}>{subtitle}</View> : null}

                        {stats ? <View style={styles.stats}>{stats}</View> : null}

                        {actions ? <View style={styles.actionBar}>{actions}</View> : null}
                    </View>
                </View>
            </View>

            {description ? (
                <ExpandableText
                    text={description}
                    maxLines={descriptionNumberOfLines}
                    style={styles.description}
                    moreText={t("lists.detail.seeMore", { defaultValue: "Daha Fazla" })}
                    lessText={t("lists.detail.seeLess", { defaultValue: "Daha Az" })}
                    toggleStyle={styles.readMoreText}
                    toggleButtonStyle={styles.readMoreButton}
                    containerStyle={styles.descriptionSection}
                    testID="detail-hero-description"
                />
            ) : null}

            {children}
        </View>
    );
}

DetailHero.Cover = DetailHeroCover;
