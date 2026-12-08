import { describe, expect, it } from "vitest";
import { librarysReducer } from "./LibraryReducer";
import * as types from "./LibraryActionTypes";

describe("librarysReducer", () => {
  it("waits for the refreshed backend list after creating a skill", () => {
    const existing = [{ definationId: "skill-1", name: "Java" }];
    const state = { librarys: existing, addingLibrarys: true };

    const next = librarysReducer(state, {
      type: types.ADD_LIBRARYS_SUCCESS,
      payload: { definationId: "skill-2", name: "React" },
    });

    expect(next.addingLibrarys).toBe(false);
    expect(next.librarys).toEqual(existing);
  });

  it("replaces the list with the authoritative backend refresh", () => {
    const refreshed = [{ definationId: "skill-2", name: "React" }];
    const next = librarysReducer(
      { librarys: [], fetchingLibrarys: true },
      { type: types.GET_LIBRARYS_SUCCESS, payload: refreshed },
    );

    expect(next.fetchingLibrarys).toBe(false);
    expect(next.librarys).toEqual(refreshed);
  });
});
