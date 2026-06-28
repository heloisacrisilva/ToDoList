"use client";

import { useMemo, useState } from "react";
import * as S from "./styled";
import { useFilter } from "@/providers/filters/FilterContext";
import { useCategories } from "@/providers/categories/CategoriesContext";

interface OptionProps {
  handleSelect: (name: number) => void;
  option: number;
  label: string;
  optionSelect?: number;
}

const Option = ({ handleSelect, label, optionSelect, option }: OptionProps) => {
  const isActive = useMemo(() => optionSelect === option, [optionSelect, option]);
  const className = isActive ? "optionActive" : "";
  
  return (
    <S.Options
      className={className}
      onClick={() => handleSelect(option)}
    >
      <S.BoxColor colorid={option} />
      {label}
    </S.Options>
  );
};

const Categories = () => {
  const { filters, updateFilter } = useFilter();
  const { categories } = useCategories();
  const [select, setSelect] = useState<number | undefined>(filters.category?.id);

  const handleSelect = (id: number) => {
    const newValue = select !== id ? id : undefined
    updateFilter('category', categories.find(({ id }) => id === newValue))
    setSelect(newValue);
  };
  return (
    <S.ContainerCategories>
      <S.Title>Categorias</S.Title>
      <S.OptionContainer>
        {categories.map(({ id, name }) => (
          <Option
            key={id}
            handleSelect={handleSelect}
            option={id}
            label={name}
            optionSelect={select}
          />
        )) }
      </S.OptionContainer>
    </S.ContainerCategories>
  );
};

export default Categories;
