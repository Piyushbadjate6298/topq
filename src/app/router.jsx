import { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { LEGACY_SECTION_ROUTES, ROUTES } from "../constants/routes";
import HomePage from "../pages/Home";
import InformationPage from "../pages/Information";
import FranchiseBusinessModel from "../pages/FranchiseBusinessModel";
import FranchiseEnquiryPage from "../pages/FranchiseEnquiry";
import NotFoundPage from "../pages/NotFound";

const informationPages = [
  {
    path: ROUTES.aboutTalentTest,
    title: "About TOPIQ Talent Test (TTT)",
    description:
      "Learn how Maharashtra's 100-day online MCQ Talent Recognition and Scholarship Challenge helps students learn, compete and excel.",
    image: "/information/about-topiq-talent-test.jpg",
  },
  {
    path: ROUTES.examFormat,
    title: "Exam Format & Smart AI Exam System",
    description:
      "Explore the 100-day exam format, secure AI-powered assessment system and the reports every student receives.",
    image: "/information/exam-format.jpg",
  },
  {
    path: ROUTES.admissionAgent,
    title: "Admission Agent / Business Associate Benefits",
    description:
      "Discover who can become a TOPIQ admission agent and the support, opportunities and benefits available.",
    image: "/information/admission-agent.jpg",
  },
  {
    path: ROUTES.foundersMessage,
    title: "Founder's Message",
    description:
      "Read the founder's vision for confident, disciplined and competitive learners across Maharashtra.",
    image: "/information/founders-message.jpg",
  },
];

function LegacySectionRedirect({ sectionId }) {
  const navigate = useNavigate();
  useEffect(() => navigate(`/#${sectionId}`, { replace: true }), [navigate, sectionId]);
  return null;
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path={ROUTES.home} element={<HomePage />} />
      <Route path={ROUTES.franchiseBusinessModel} element={<FranchiseBusinessModel />} />
      <Route path={ROUTES.franchiseEnquiry} element={<FranchiseEnquiryPage />} />
      {informationPages.map((page) => (
        <Route
          key={page.path}
          path={page.path}
          element={<InformationPage {...page} />}
        />
      ))}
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
