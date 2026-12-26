/* eslint-disable react/prop-types */
import { createContext, useEffect, useState } from "react";

const DataContext = createContext();

const STORAGE_KEY = "recycle_rally_auth";

function readSavedAuth() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export const DataProvider = ({ children }) => {
  const saved = readSavedAuth();
  const [user, setUser] = useState(Boolean(saved?.user));
  const [token, setToken] = useState(saved?.token || "");
  const [userID, setUserID] = useState(saved?.userID || "");
  const [userName, setuserName] = useState(saved?.userName || "");
  const [userEmail, setUserEmail] = useState(saved?.userEmail || "");
  const [userMobile, setUserMobile] = useState(saved?.userMobile || "");

  useEffect(() => {
    try {
      if (user && userID) {
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ user, token, userID, userName, userEmail, userMobile })
        );
      } else {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [user, token, userID, userName, userEmail, userMobile]);

  const logout = () => {
    setUser(false);
    setToken("");
    setUserID("");
    setuserName("");
    setUserEmail("");
    setUserMobile("");
  };

  return (
    <DataContext.Provider
      value={{
        user,
        setUser,
        token,
        setToken,
        setUserID,
        userID,
        userName,
        setuserName,
        setUserEmail,
        userEmail,
        userMobile,
        setUserMobile,
        logout,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
export default DataContext;
