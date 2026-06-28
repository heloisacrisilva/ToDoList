import React from "react";
import * as S from "./styled";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const Checkbox = ({ checked, onChange }: CheckboxProps) => {
  const handleCheckboxChange = (check: boolean) => {
    onChange(check);
  };

  return (
    <S.ContainerCheckbox>
      <S.Checkbox
        type="checkbox"
        checked={checked}
        onChange={(e) => handleCheckboxChange(e.target.checked)}
      />
    </S.ContainerCheckbox>
  );
};

export default Checkbox;
