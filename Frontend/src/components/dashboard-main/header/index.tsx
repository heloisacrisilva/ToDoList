import MobileMenu from "@/components/menuMobile";
import * as S from "./styled";

interface HeaderPrincipalProps {
  taskCount: number;
}

const HeaderPrincipal = ({ taskCount }: HeaderPrincipalProps) => {
  return (
    <S.Header>
      <S.Title>
        Minhas tarefas
        <S.TaskCounter className="task-counter">{taskCount}</S.TaskCounter>
      </S.Title>
      <MobileMenu />
    </S.Header>
  );
};

export default HeaderPrincipal;
