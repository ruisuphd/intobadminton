import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  clearNotifyMeIntent,
  getNotifyMeIntent,
  setNotifyMeIntent,
} from "./notify-me";

function installLocalStorageMock() {
  const store = new Map<string, string>();
  const mock = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => store.clear(),
  };
  vi.stubGlobal("localStorage", mock);
}

describe("notify-me", () => {
  beforeAll(() => {
    installLocalStorageMock();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("stores and retrieves intent per product", () => {
    setNotifyMeIntent("yonex-arcsaber-11-pro", "Player@Example.com");
    const row = getNotifyMeIntent("yonex-arcsaber-11-pro");
    expect(row?.email).toBe("player@example.com");
    expect(row?.productId).toBe("yonex-arcsaber-11-pro");
  });

  it("clears intent", () => {
    setNotifyMeIntent("victor-aurora", "a@b.co");
    const other = setNotifyMeIntent("yy-as-50", "c@d.co");
    expect(clearNotifyMeIntent("victor-aurora")).toBe(true);
    expect(getNotifyMeIntent("victor-aurora")).toBeNull();
    expect(getNotifyMeIntent("yy-as-50")).toEqual(other);
  });

  it("reports write failures and keeps existing reminders", () => {
    const pending = setNotifyMeIntent("yy-as-50", "player@example.com");
    vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("Storage full");
    });
    expect(setNotifyMeIntent("another", "other@example.com")).toBeNull();
    expect(clearNotifyMeIntent("yy-as-50")).toBe(false);
    expect(getNotifyMeIntent("yy-as-50")).toEqual(pending);
  });

  it("does not overwrite the queue when storage cannot be read", () => {
    vi.spyOn(localStorage, "getItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
    const write = vi.spyOn(localStorage, "setItem");
    expect(setNotifyMeIntent("yy-as-50", "player@example.com")).toBeNull();
    expect(clearNotifyMeIntent("yy-as-50")).toBe(false);
    expect(write).not.toHaveBeenCalled();
  });
});
