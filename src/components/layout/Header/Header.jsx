import { useCallback, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { sectionNavigation } from "../../../config/navigation";
import { SECTION_ORDER } from "../../../constants/sectionIds";
import { useActiveSection } from "../../../hooks/useActiveSection";
import { useClickOutside } from "../../../hooks/useClickOutside";
import { useScrollToSection } from "../../../hooks/useScrollToSection";
import { useLanguage } from "../../../context/LanguageContext";
import LanguageDropdown from "../../common/LanguageDropdown";
import Logo from "../../common/Logo";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();
  const { t } = useLanguage();
  const isHomePage = location.pathname === "/";
  const activeSection = useActiveSection(SECTION_ORDER, isHomePage);
  const scrollToSection = useScrollToSection(isHomePage);
  const closeMenu = useCallback(() => setIsOpen(false), []);
  useClickOutside(menuRef, closeMenu);

  const handleSectionClick = (event, sectionId) => {
    closeMenu();
    scrollToSection(event, sectionId);
  };

  return (
    <header className="nav minimal-header">
      <div className="nav-inner">
        <Link
          to="/#home"
          onClick={(event) => handleSectionClick(event, "home")}
          className="logo-link"
        >
          <Logo />
        </Link>
        <div className="nav-actions" ref={menuRef}>
          <button
            className="why-trigger"
            onClick={() => setIsOpen((value) => !value)}
            aria-expanded={isOpen}
            aria-haspopup="menu"
          >
            {t("Why TOPIQ")}
            <ChevronDown className={isOpen ? "rotated" : ""} />
          </button>
          <AnimatePresence>
            {isOpen && (
              <motion.nav
                className="join-menu why-menu"
                role="menu"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                {sectionNavigation.map(({ id, path, label }) => (
                  <Link
                    role="menuitem"
                    aria-current={
                      path
                        ? location.pathname === path
                          ? "page"
                          : undefined
                        : activeSection === id
                          ? "page"
                          : undefined
                    }
                    className={
                      path
                        ? location.pathname === path
                          ? "active"
                          : ""
                        : activeSection === id
                          ? "active"
                          : ""
                    }
                    key={path || id}
                    to={path || `/#${id}`}
                    onClick={
                      path
                        ? closeMenu
                        : (event) => handleSectionClick(event, id)
                    }
                  >
                    {t(label)}
                  </Link>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
          <LanguageDropdown />
        </div>
      </div>
    </header>
  );
}
