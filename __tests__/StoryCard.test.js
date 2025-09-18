import React from "react";
import { render } from "@testing-library/react-native";
import StoryCard from "../components/StoryCard";

describe("StoryCard Component", () => {
  it("renders title and author correctly", () => {
    const { getByText } = render(
      <StoryCard title="My Story" author="Dhruvisha" />
    );
    expect(getByText("My Story")).toBeTruthy();
    expect(getByText("Dhruvisha")).toBeTruthy();
  });
});
