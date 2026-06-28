import { useState, ReactNode } from 'react';
import { SlArrowRight } from "react-icons/sl";
import * as S from './styled';

interface CollapseProps {
  title: string;
  children: ReactNode;
}

const Collapse: React.FC<CollapseProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleCollapse = () => setIsOpen(!isOpen);

  return (
    <S.CollapseContainer>
      <S.CollapseHeader onClick={toggleCollapse}>
        <S.TitleContainer>
          <span>{title}</span>
        </S.TitleContainer>
        <S.ArrowIcon
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <SlArrowRight size={22}/>
        </S.ArrowIcon>
      </S.CollapseHeader>
      <S.CollapseContent
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      >
        {children}
      </S.CollapseContent>
    </S.CollapseContainer>
  );
};

export default Collapse;
