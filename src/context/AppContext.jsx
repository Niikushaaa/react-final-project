import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AppContext = createContext(null);

const translations = {
  ka: {
    navHome: "მთავარი",
    navUsers: "მომხმარებლები",
    navFavorites: "რჩეულები",
    navAbout: "პროექტი",
    heroBadge: "React Final Project",
    heroTitle: "თანამედროვე React ვებ აპლიკაცია",
    heroText:
      "პროექტში გამოყენებულია React Hooks, React Router, API ინტეგრაცია, LocalStorage, SCSS, მოდალური ფანჯარა, ანიმაციები და რესპონსივი დიზაინი.",
    heroButton: "მომხმარებლების ნახვა",
    usersTitle: "მომხმარებლები",
    usersSubtitle: "მონაცემები წამოღებულია JSONPlaceholder API-დან Axios-ის გამოყენებით.",
    favoritesTitle: "რჩეული მომხმარებლები",
    favoritesEmpty: "რჩეულებში მომხმარებელი ჯერ არ დაგიმატებია.",
    details: "დეტალები",
    add: "დამატება",
    remove: "წაშლა",
    loading: "იტვირთება...",
    error: "მონაცემების წამოღება ვერ მოხერხდა.",
    aboutTitle: "პროექტის შესახებ",
    aboutText:
      "ეს აპლიკაცია შექმნილია სასწავლო დავალებისთვის და ფარავს ყველა ძირითად მოთხოვნას: გვერდები, ნავიგაცია, API, Storage, თემები, ენები, მოდალი და რესპონსივი UI.",
  },
  en: {
    navHome: "Home",
    navUsers: "Users",
    navFavorites: "Favorites",
    navAbout: "About",
    heroBadge: "React Final Project",
    heroTitle: "Modern React Web Application",
    heroText:
      "The project uses React Hooks, React Router, API integration, LocalStorage, SCSS, modal window, animations and responsive design.",
    heroButton: "View Users",
    usersTitle: "Users",
    usersSubtitle: "Data is fetched from JSONPlaceholder API using Axios.",
    favoritesTitle: "Favorite Users",
    favoritesEmpty: "You have not added any favorite users yet.",
    details: "Details",
    add: "Add",
    remove: "Remove",
    loading: "Loading...",
    error: "Could not fetch users.",
    aboutTitle: "About Project",
    aboutText:
      "This application is created for an educational assignment and covers all main requirements: pages, navigation, API, Storage, themes, languages, modal and responsive UI.",
  },
};

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [language, setLanguage] = useState(() => localStorage.getItem("language") || "ka");
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.className = theme;
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  const toggleLanguage = () => {
    setLanguage((currentLanguage) => (currentLanguage === "ka" ? "en" : "ka"));
  };

  const toggleFavorite = (user) => {
    setFavorites((currentFavorites) => {
      const isAlreadyFavorite = currentFavorites.some((item) => item.id === user.id);

      if (isAlreadyFavorite) {
        return currentFavorites.filter((item) => item.id !== user.id);
      }

      return [...currentFavorites, user];
    });
  };

  const value = useMemo(
    () => ({
      theme,
      language,
      text: translations[language],
      favorites,
      toggleTheme,
      toggleLanguage,
      toggleFavorite,
    }),
    [theme, language, favorites]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }

  return context;
}
