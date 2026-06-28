"use client";

import * as S from "./styled";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()

  const handleHome = () => {
    router.push('/dashboard') ;
  };

  return (
      <S.Background>
        <S.ImageContainer>
          <S.ProjectName>TO DO LIST</S.ProjectName>
          <S.StyledImage
          src={"/assets/home.svg"} 
          alt="Ilustração da home page" 
          priority
          layout="responsive"
          width={700}
          height={475}
          />
        </S.ImageContainer>
        <S.Welcome>
          <div>
            <S.BemVindo>Bem-vindo!</S.BemVindo>
            <S.Text>
              Comece agora a criar, gerenciar e completar suas tarefas de forma
              simples e eficiente.
            </S.Text>
          </div>
          <S.Entrar onClick={handleHome} aria-label="Entrar no To do List">ENTRAR</S.Entrar>
        </S.Welcome>
      </S.Background>
  );
}
