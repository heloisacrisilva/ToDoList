"use client";

import { useMemo, useState } from "react";
import * as S from "./styled";
import { useFilter } from "@/providers/filters/FilterContext";
import { Status as StatusType } from "@/types";

interface StatusProps {
  handleSelect: (status: StatusType) => void;
  option: StatusType;
  label: string;
  optionSelect?: StatusType;
}

const Status = ({ handleSelect, label, optionSelect, option }: StatusProps) => {
  const isActive = useMemo(() => optionSelect === option, [optionSelect, option]);
  const className = isActive ? "optionActive" : "";
  return (
    <S.Options
      className={className}
      onClick={() => handleSelect(option)}
    >
      <S.BoxColor className={option} />
      {label}
    </S.Options>
  );
};

const StatusTask = () => {
  const {filters, updateFilter} = useFilter();
  const [select, setSelect] = useState<StatusType | undefined>(filters.status)

  const handleSelect = (name: StatusType) => {
    const newValue = select !== name ? name : undefined
    updateFilter('status', newValue)
    setSelect(newValue);
  };

  return (
    <S.ContainerStatus>
      <S.Title>Status da tarefa</S.Title>
      <S.OptionStatus>
        <Status
          handleSelect={handleSelect}
          optionSelect={select}
          option="completed"
          label="Concluída"
        />
        <Status
          handleSelect={handleSelect}
          optionSelect={select}
          option="pending"
          label="Pendente"
        />
      </S.OptionStatus>
    </S.ContainerStatus>
  );
};

export default StatusTask;
