'use client'

import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Priority, Status, Category } from '@/types';

export interface Filters {
  status?: Status;
  priority?: Priority;
  category?: Category;
  search?: string;
}

interface FilterContextType {
  filters: Filters;
  updateFilter: <K extends keyof Filters>(name: K, value: Filters[K]) => void;
}

const initialState: Filters = {}

const FilterContext = createContext<FilterContextType | undefined>(undefined);


export const FilterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [filters, setFilters] = useState<Filters>(initialState);
  
    const updateFilter: FilterContextType['updateFilter'] = (name, value) => {
        setFilters((prevFilters) => ({
          ...prevFilters,
          [name]: value,
        }));
      };

    return (
      <FilterContext.Provider value={{ filters, updateFilter }}>
        {children}
      </FilterContext.Provider>
    );
  };
  
  export const useFilter = (): FilterContextType => {
    const context = useContext(FilterContext);
    if (!context) {
      throw new Error('useFilter deve ser usado dentro de um FilterProvider');
    }
    return context;
  };