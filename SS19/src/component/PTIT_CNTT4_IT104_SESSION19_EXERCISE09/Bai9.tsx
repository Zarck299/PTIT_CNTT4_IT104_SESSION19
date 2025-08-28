import { createContext, useContext, useState} from "react";
import type { ReactNode } from "react"
type LanguageContextType = {
  language: "en" | "vi";
  changeLanguage: (lang: "en" | "vi") => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);
const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<"en" | "vi">("en");

  const changeLanguage = (lang: "en" | "vi") => {
    setLanguage(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
};
const LanguageSelector = () => {
  const { language, changeLanguage } = useLanguage();
  return (
    <div style={{ marginBottom: "20px" }}>
      🌐 Ngôn ngữ hiện tại:{" "}
      <select
        value={language}
        onChange={(e) => changeLanguage(e.target.value as "en" | "vi")}
      >
        <option value="en">English</option>
        <option value="vi">Tiếng Việt</option>
      </select>
    </div>
  );
};

const Greeting = () => {
  const { language } = useLanguage();
  return (
    <h1>
      {language === "en" ? "Welcome!" : "Xin chào!"}
    </h1>
  );
};

export default function AppLanguageChange() {
  return (
    <LanguageProvider>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <LanguageSelector />
        <Greeting />
      </div>
    </LanguageProvider>
  );
}
