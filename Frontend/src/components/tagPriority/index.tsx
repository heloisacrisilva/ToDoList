import React from 'react';
import * as S from "./styled"

import {
    FcLowPriority,
    FcMediumPriority,
    FcHighPriority,
  } from "react-icons/fc";
import { Priority } from '@/types';

interface TagProps {
  type: Priority;
}

const TagPriority = ({type}: TagProps) => {
    const labels = {
        low: <FcLowPriority size={19}/>,
        medium: <FcMediumPriority size={19}/>,
        high: <FcHighPriority size={19}/>,
    };

  return (
    <S.Container className={type}>
      {labels[type]}
    </S.Container>
  );
};

export default TagPriority;