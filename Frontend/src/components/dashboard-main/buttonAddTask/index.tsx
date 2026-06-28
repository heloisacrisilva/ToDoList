import * as S from "./styled";
import { GoPlusCircle } from "react-icons/go";

interface ButtonProps {
    onClick: () => void;
}

const ButtonAddTask = ({ onClick }: ButtonProps) => {
    
    return (
        <S.DivButton>
            <S.AddTaskButton onClick={onClick}>
            <GoPlusCircle size={26} color="#757575" />
                Criar tarefa
            </S.AddTaskButton>
        </S.DivButton>
    );
};

export default ButtonAddTask;
