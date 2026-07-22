import { Globe2 } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

export default function LanguageDropdown() {
  const { language, setLanguage } = useLanguage();
  return (
    <label className="language-select">
      <Globe2 />
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        aria-label="Language"
      >
        <option value="en">English</option>
        <option value="mr">मराठी</option>
        <option value="hi">हिन्दी</option>
      </select>
    </label>
  );
}
