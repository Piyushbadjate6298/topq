import { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { LEGACY_SECTION_ROUTES, ROUTES } from "../constants/routes";
import HomePage from "../pages/Home";
import NotFoundPage from "../pages/NotFound";

function LegacySectionRedirect({ sectionId }) {
  const navigate = useNavigate();
  useEffect(() => navigate(`/#${sectionId}`, { replace: true }), [navigate, sectionId]);
  return null;
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path={ROUTES.home} element={<HomePage />} />
      {Object.entries(LEGACY_SECTION_ROUTES).map(([path, sectionId]) => (
        <Route
          key={path}
          path={path}
          element={<LegacySectionRedirect sectionId={sectionId} />}
        />
      ))}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
