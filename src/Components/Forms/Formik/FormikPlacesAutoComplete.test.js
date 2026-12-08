import { describe, expect, it } from "vitest";
import { isGooglePlacesAvailable } from "./FormikPlacesAutoComplete";

describe("Google Places availability", () => {
  it("falls back when the Maps library is absent", () => {
    expect(isGooglePlacesAvailable({})).toBe(false);
  });

  it("uses autocomplete when the Places library is loaded", () => {
    expect(isGooglePlacesAvailable({ google: { maps: { places: {} } } })).toBe(true);
  });
});
