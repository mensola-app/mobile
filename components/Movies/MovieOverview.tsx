import { useStyles } from "./styles";
import { MovieOverviewProps } from "./types";
import { useTranslation } from "react-i18next";
import ExpandableText from "@/components/ExpandableText";

export default function MovieOverview({ movie }: MovieOverviewProps) {
    const styles = useStyles();
    const { t } = useTranslation();
    const overviewText = movie?.overview ?? t("movies.detail.emptyOverview");

    return (
        <ExpandableText
            text={overviewText}
            maxLines={3}
            style={styles.overview}
            moreText={t("movies.detail.seeMore")}
            lessText={t("movies.detail.seeLess")}
            toggleStyle={styles.expandBtnText}
            containerStyle={styles.overviewWrapper}
            pressWholeText
            testID="movie-overview-text"
        />
    );
}
