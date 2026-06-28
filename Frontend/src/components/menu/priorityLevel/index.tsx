import { useMemo, useState } from "react";
import Collapse from "../../collapse";
import * as S from "./styled";
import {
  FcLowPriority,
  FcMediumPriority,
  FcHighPriority,
} from "react-icons/fc";
import { useFilter } from "@/providers/filters/FilterContext";
import { Priority } from "@/types";

interface LevelProps {
  handleSelect: (name: Priority) => void;
  level: Priority;
  label: string;
  levelSelect?: Priority;
}

const Level = ({ handleSelect, label, levelSelect, level }: LevelProps) => {
  const isActive = useMemo(() => levelSelect === level, [levelSelect, level]);
  const className = isActive ? "levelActive" : "";

  const Icon = () => (
    <>
      {level === "low" ? (
        <FcLowPriority size={22}/>
      ) : level === "medium" ? (
        <FcMediumPriority size={22}/>
      ) : level === "high" ? (
        <FcHighPriority size={22}/>
      ) : (
        <></>
      )}
    </>
  );

  return (
    <S.Option 
    className={className} 
    onClick={() => handleSelect(level)}>
      <Icon />
      {label}
    </S.Option>
  );
};

const PriorityLevel = () => {
  const {filters, updateFilter} = useFilter();
  const [select, setSelect] = useState<Priority | undefined>(filters.priority);

  const handleSelect = (name: Priority) => {
    const newValue = select !== name ? name : undefined
    updateFilter('priority', newValue)
    setSelect(newValue)
  };

  return (
      <Collapse title="Níveis de prioridade">
        <S.OptionsContainer>
          <Level
            handleSelect={handleSelect}
            levelSelect={select}
            label="Baixa"
            level="low"
          />
          <Level
            handleSelect={handleSelect}
            levelSelect={select}
            label="Média"
            level="medium"
          />
          <Level
            handleSelect={handleSelect}
            levelSelect={select}
            label="Alta"
            level="high"
          />
        </S.OptionsContainer>
      </Collapse>
  );
};

export default PriorityLevel;
