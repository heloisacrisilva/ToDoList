import React from "react";
import * as S from './styled'

export interface ButtonProps {
    buttonProps?:React.ButtonHTMLAttributes<HTMLButtonElement>;
    buttonText?: string;
}

const ButtonCreateTask: React.FC<ButtonProps> = ({buttonText = "Enviar", buttonProps }) => {
    return (
        <S.ContainerButton>
            <S.ButtonCreate
            type="submit"
            {...buttonProps}
            >{buttonText}</S.ButtonCreate>
        </S.ContainerButton>
    )
}

export default ButtonCreateTask;