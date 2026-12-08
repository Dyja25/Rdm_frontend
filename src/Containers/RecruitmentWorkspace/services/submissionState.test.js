import { describe, expect, it } from "vitest";
import { countSubmissionState, getSubmissionState } from "./submissionState";

describe("recruitment submission state", () => {
  it("recognizes workflow stages when legacy flags are absent", () => {
    expect(getSubmissionState({ stageName: "Selected" })).toBe("selected");
    expect(getSubmissionState({ status: "Onboarding" })).toBe("onboarding");
    expect(getSubmissionState({ stage: "Drop" })).toBe("dropped");
  });

  it("still recognizes legacy backend flags", () => {
    expect(getSubmissionState({ approveInd: true })).toBe("selected");
    expect(getSubmissionState({ onboardInd: true })).toBe("onboarding");
    expect(getSubmissionState({ rejectInd: true })).toBe("dropped");
  });

  it("counts the same states shown by the Kanban columns", () => {
    const submissions = [{ stageName: "Drop" }, { stageName: "Selected" }, { stageName: "Selected" }];
    expect(countSubmissionState(submissions, "selected")).toBe(2);
    expect(countSubmissionState(submissions, "dropped")).toBe(1);
  });
});
