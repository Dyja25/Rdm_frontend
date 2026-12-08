import { afterEach, describe, expect, it, vi } from "vitest";
import axios from "axios";
import { message } from "antd";
vi.mock("antd", () => ({ message: { error: vi.fn() } }));
vi.mock("../Containers/Auth/AuthAction", () => ({
  getCallsListByUserId: vi.fn(),
  getEventsListByUserId: vi.fn(),
}));
import { addCall, updateCall } from "../Containers/Call/CallAction";
import { addEvent, updateEvent } from "../Containers/Event/EventAction";
const originalAdapter = axios.defaults.adapter;
afterEach(() => { axios.defaults.adapter = originalAdapter; vi.unstubAllGlobals(); vi.clearAllMocks(); });
describe("Gesprekken en afspraken opslaan", () => {
  const mutations = [
    ["gesprek toevoegen", cb => addCall({}, cb)],
    ["gesprek wijzigen", cb => updateCall("C-1", {}, cb)],
    ["afspraak toevoegen", cb => addEvent({}, cb)],
    ["afspraak wijzigen", cb => updateEvent("E-1", {}, cb)],
  ];
  it.each(mutations)("%s sluit uitsluitend na succesvolle opslag", async (_, mutation) => {
    vi.stubGlobal("sessionStorage", { getItem: () => "test-token" });
    const callback = vi.fn();
    const dispatch = vi.fn();
    const getState = () => ({ auth: { userDetails: { userId: "U-1" } } });
    axios.defaults.adapter = vi.fn().mockRejectedValue(new Error("offline"));
    expect(await mutation(callback)(dispatch, getState)).toBe(false);
    expect(callback).not.toHaveBeenCalled();
    expect(message.error).toHaveBeenCalled();
    axios.defaults.adapter = vi.fn().mockResolvedValue({ data: { id: "saved" } });
    expect(await mutation(callback)(dispatch, getState)).toEqual({ id: "saved" });
    expect(callback).toHaveBeenCalledTimes(1);
  });
});
