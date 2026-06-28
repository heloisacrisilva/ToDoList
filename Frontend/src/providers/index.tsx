"use server";

import { ReactNode } from "react";
import { FilterProvider } from "./filters/FilterContext";
import { TaskProvider } from "./task/TaskContext";
import ClientProviders from "./client.providers";
import { CategoryProvider } from "./categories/CategoriesContext";

interface ProvidersProps {
  children: ReactNode;
}

const Providers = async ({ children }: ProvidersProps) => {
  return (
    <>
      <ClientProviders>
        <CategoryProvider>
          <FilterProvider>
            <TaskProvider>{children}</TaskProvider>
          </FilterProvider>
        </CategoryProvider>
      </ClientProviders>
    </>
  );
};

export default Providers;
