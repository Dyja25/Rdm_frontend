import { describe, expect, it } from "vitest";
import { requirementReducer } from "./RequirementReducer";
import { GET_ALL_REQUIREMENT_TABLE_SUCCESS } from "./RequirementActionTypes";

const requirement = (recruitmentId, jobOrder) => ({
  recruitmentId,
  jobOrder,
});

describe("requirementReducer", () => {
  it("replaces existing rows when the first page is loaded again", () => {
    const existingState = {
      requirementTable: [requirement("old", "REQ-OLD")],
      fetchingAllRequirementTable: true,
    };

    const nextState = requirementReducer(existingState, {
      type: GET_ALL_REQUIREMENT_TABLE_SUCCESS,
      payload: [requirement("new", "REQ-NEW")],
      meta: { pageNo: 0 },
    });

    expect(nextState.requirementTable).toEqual([requirement("new", "REQ-NEW")]);
  });

  it("does not duplicate a requirement across pagination responses", () => {
    const existingState = {
      requirementTable: [requirement("same", "REQ-001")],
      fetchingAllRequirementTable: true,
    };

    const nextState = requirementReducer(existingState, {
      type: GET_ALL_REQUIREMENT_TABLE_SUCCESS,
      payload: [
        requirement("same", "REQ-001"),
        requirement("next", "REQ-002"),
      ],
      meta: { pageNo: 1 },
    });

    expect(nextState.requirementTable).toEqual([
      requirement("same", "REQ-001"),
      requirement("next", "REQ-002"),
    ]);
  });
});
