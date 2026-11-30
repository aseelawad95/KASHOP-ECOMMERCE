
import { create } from "zustand";


export const useLanguageStore = create((set,get) => ({
    lang: localStorage.getItem('language') || 'en',
    toggleLanguage: () => {
  const currentLang = get().lang;
  const newlang = currentLang == "en" ? "ar" : "en";
  localStorage.setItem("language", newlang);
  set({ lang: newlang });
}
}));
  

