import { Route, Routes } from "react-router";
import Home from "../views/auth/login";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}
