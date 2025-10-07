import { Route, Routes } from "react-router-dom";
import ProductListPage from "../pages/ProductListPage";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ProductListPage />} />
    </Routes>
  );
};
