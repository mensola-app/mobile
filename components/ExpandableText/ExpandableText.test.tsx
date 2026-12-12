import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import ExpandableText from "./index";

describe("ExpandableText", () => {
    it("keeps visible text clamped initially while measuring full line count", () => {
        const { getByTestId, queryByText } = render(
            <ExpandableText
                text="Line 1\nLine 2\nLine 3\nLine 4"
                maxLines={2}
                moreText="See more"
                lessText="See less"
                testID="desc"
            />
        );

        expect(getByTestId("desc").props.numberOfLines).toBe(2);
        expect(queryByText("See more")).toBeNull();

        fireEvent(getByTestId("desc-measure", { includeHiddenElements: true }), "textLayout", {
            nativeEvent: { lines: [{}, {}, {}] },
        });

        expect(queryByText("See more")).toBeTruthy();
        expect(getByTestId("desc").props.numberOfLines).toBe(2);
    });

    it("toggles between clamped and expanded state via button when pressWholeText is false", () => {
        const { getByTestId, getByText } = render(
            <ExpandableText
                text="Long description"
                maxLines={2}
                moreText="See more"
                lessText="See less"
                testID="desc"
            />
        );

        fireEvent(getByTestId("desc-measure", { includeHiddenElements: true }), "textLayout", {
            nativeEvent: { lines: [{}, {}, {}] },
        });

        fireEvent.press(getByText("See more"));
        expect(getByTestId("desc").props.numberOfLines).toBeUndefined();
        expect(getByText("See less")).toBeTruthy();

        fireEvent.press(getByText("See less"));
        expect(getByTestId("desc").props.numberOfLines).toBe(2);
        expect(getByText("See more")).toBeTruthy();
    });

    it("resets expanded and measured state when text prop changes", () => {
        const { getByTestId, getByText, queryByText, rerender } = render(
            <ExpandableText
                text="First long text"
                maxLines={2}
                moreText="See more"
                lessText="See less"
                testID="desc"
            />
        );

        fireEvent(getByTestId("desc-measure", { includeHiddenElements: true }), "textLayout", {
            nativeEvent: { lines: [{}, {}, {}] },
        });
        fireEvent.press(getByText("See more"));
        expect(getByTestId("desc").props.numberOfLines).toBeUndefined();

        rerender(
            <ExpandableText
                text="Second short text"
                maxLines={2}
                moreText="See more"
                lessText="See less"
                testID="desc"
            />
        );

        expect(getByTestId("desc").props.numberOfLines).toBe(2);
        expect(queryByText("See less")).toBeNull();
        expect(getByTestId("desc-measure", { includeHiddenElements: true })).toBeTruthy();
    });
});
