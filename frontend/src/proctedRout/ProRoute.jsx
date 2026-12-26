import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useContext } from "react";
import DataContext from "../dataContext/DataContext";

function ProRoute() {
  const { user } = useContext(DataContext);
  const location = useLocation();
  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
}

export default ProRoute;
