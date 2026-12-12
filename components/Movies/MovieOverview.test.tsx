import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import MovieOverview from "./MovieOverview";

describe("MovieOverview Component", () => {
    it("should render movie description correctly", () => {
        const { getByTestId } = render(<MovieOverview movie={{ overview: "Bu bir bilim kurgu filmidir." } as any} />);

        expect(getByTestId("movie-overview-text").props.children).toBe("Bu bir bilim kurgu filmidir.");
    });

    it("should render fallback text when description is missing", () => {
        const { getByTestId } = render(<MovieOverview movie={{} as any} />);

        expect(getByTestId("movie-overview-text").props.children).toBe("movies.detail.emptyOverview");
    });

    it("should show seeMore immediately when text exceeds 3 lines and toggle on press", () => {
        const longOverview = "Çok uzun bir film açıklaması. ".repeat(10);
        const { getByTestId, getByText, queryByText } = render(
            <MovieOverview movie={{ overview: longOverview } as any} />,
        );

        const visibleText = getByTestId("movie-overview-text");
        expect(visibleText.props.numberOfLines).toBe(3);

        // Simulate initial layout measurement from the hidden un-clamped Text
        const measureText = getByTestId("movie-overview-text-measure", { includeHiddenElements: true });
        fireEvent(measureText, "textLayout", {
            nativeEvent: { lines: [{}, {}, {}, {}] },
        });

        expect(getByText("movies.detail.seeMore")).toBeTruthy();

        fireEvent.press(visibleText);
        expect(visibleText.props.numberOfLines).toBeUndefined();
        expect(getByText("movies.detail.seeLess")).toBeTruthy();

        fireEvent.press(visibleText);
        expect(visibleText.props.numberOfLines).toBe(3);
        expect(queryByText("movies.detail.seeMore")).toBeTruthy();
    });

    it("should not show seeMore when text is 3 lines or shorter", () => {
        const { getByTestId, queryByText } = render(<MovieOverview movie={{ overview: "Kısa açıklama." } as any} />);

        const measureText = getByTestId("movie-overview-text-measure", { includeHiddenElements: true });
        fireEvent(measureText, "textLayout", {
            nativeEvent: { lines: [{}, {}, {}] },
        });

        expect(queryByText("movies.detail.seeMore")).toBeNull();
    });
});
