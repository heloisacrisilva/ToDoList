'use client'

import React, { createContext, useContext, ReactNode, useCallback, useState, useEffect } from "react";
import { Category } from "@/types";
import { getApiCategories } from "@/actions/category";

interface CategoriesContextType {
  categories: Category[];
}

const CategoriesContext = createContext<CategoriesContextType | undefined>(undefined);

export const CategoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  
  const getcategories = useCallback(async () => {
    const categories = await getApiCategories();
    setCategories(categories);
  }, []);
  
  useEffect(() => {
    getcategories();
  }, [getcategories]);

  return (
    <CategoriesContext.Provider value={{ categories }}> 
      {children}
    </CategoriesContext.Provider>
  );
};

export const useCategories = (): CategoriesContextType => {
  const context = useContext(CategoriesContext);
  if (!context) {
    throw new Error("useCategories deve ser usado dentro de um CategoriesProvider");
  }
  return context;
};
