import React, { useState, useEffect, createContext, useContext } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import Navbar from "./components/Navbar.jsx";
import Toast from "./components/Toast.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";

export const AppCtx = createContext(null);

export default function App() {
  const [page, setPage] = useState("home");
  const [productId, setProductId] = useState(null);
  const [toast, setToast] = useState({ msg: "", visible: false });

  const currentUser = useQuery(api.lumiere.currentUser);
  const seed = useMutation(api.lumiere.seedProducts);

  useEffect(() => { seed().catch(() => {}); }, []);

  const navigate = (target, pid = null) => {
    setProductId(pid);
    setPage(target);
    window.scrollTo(0, 0);
  };

  const showToast = (msg) => {
    setToast({ msg, visible: true });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3000);
  };

  return (
    <AppCtx.Provider value={{ navigate, currentUser, showToast }}>
      <Navbar />
      <main key={page} className="page-enter">
        {page === "home"     && <HomePage />}
        {page === "detail"   && <ProductDetailPage productId={productId} />}
        {page === "login"    && <LoginPage />}
        {page === "register" && <RegisterPage />}
      </main>
      <Toast message={toast.msg} visible={toast.visible} />
    </AppCtx.Provider>
  );
}
