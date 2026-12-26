import "./App.css";
import Login from "./Login";
import Signup from "./Signup";
import ForgotPassword from "./ForgotPassword";
import ProRoute from "./proctedRout/ProRoute";
import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import Buy from "./componentes/Buy";
import Sell from "./componentes/Sell";
import { DataProvider } from "../src/dataContext/DataContext";
import Profile from "./componentes/Profile";
import Blog from "./componentes/Blog";
import MapWithSearch from "./componentes/MapWithSearch";
import BlogDetailPage from "./componentes/BlogDetailPage";

function App() {
  return (
    <>
      <DataProvider>
        <Routes>
          <Route element={<ProRoute />}>
            <Route path="/sell" element={<Sell />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/sign" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/buy" element={<Buy />} />
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/MapWithSearch" element={<MapWithSearch />} />
          <Route path="/blog/:id" element={<BlogDetailPage />} />
        </Routes>
      </DataProvider>
    </>
  );
}

export default App;
