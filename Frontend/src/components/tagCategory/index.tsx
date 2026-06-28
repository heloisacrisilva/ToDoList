import React from 'react';
import * as S from "./styled"
import { Category } from '@/types';

interface TagProps {
  type: Category
}

const TagCategory = ({type}: TagProps) => {
  return (
    <S.ContainerTag >
      <S.BoxColor
        category={type.id}
      />
      {type.name}
    </S.ContainerTag>
  );
};

export default TagCategory;