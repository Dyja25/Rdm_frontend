// Storage can contain stale or partially written values after an interrupted login.
export const readSessionUser = (storage = sessionStorage) => {
  try {
    const user = JSON.parse(storage.getItem("userDetails"));
    return user && typeof user === "object" && !Array.isArray(user) ? user : {};
  } catch {
    return {};
  }
};

export const readSessionToken = (storage = sessionStorage) => {
  try {
    const token = storage.getItem("token")?.trim();
    return token && token !== "null" && token !== "undefined" ? token : null;
  } catch {
    return null;
  }
};
