import React, { createContext, useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import axios from "axios";
import Loader from "./components/Layout/Loader.jsx";

export const Context = createContext({ isAuthorized: false });

const AppWrapper = () => {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_BASE_URL}/api/v1/user/getuser`, {
        withCredentials: true,
      })
      .then(({ data }) => {
        setIsAuthorized(true);
        setUser(data.user);
      })
      .catch(() => setIsAuthorized(false))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Context.Provider value={{ isAuthorized, setIsAuthorized, user, setUser, loading }}>
      {showLoader && <Loader />}
      <App />
    </Context.Provider>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppWrapper />
  </React.StrictMode>
);
