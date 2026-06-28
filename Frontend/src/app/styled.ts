import styled from "styled-components";
import Image from "next/image";

export const Background = styled.div`
  background: ${({ theme }) => theme.palette.backgrounds.home};
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 7%;
  padding: 5%;

  @media (max-width: 920px) {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 2rem;
  }
`;

export const Welcome = styled.div`
  width: 30%;
  height: 80%;
  background-color: ${({ theme }) => theme.palette.backgrounds.menu};
  border: 1px solid #ccc;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2.5rem;
  text-align: center;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);

  @media (max-width: 920px) {
    width: 70%;
    height: 70%;
    right: 10px;
    left: 10px;
  }
`;

export const StyledImage = styled(Image)`

  @media (max-width: 920px) {
    display: none;
  }
`;

export const ImageContainer = styled.div`
  width: 40%;
  max-width: 40%;
  height: 80%;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-direction: column;


  @media (max-width: 920px) {
    height: auto;
  }
`;

export const ProjectName = styled.h1`
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semiBold};
  font-size: 40px;
  color: ${({ theme }) => theme.palette.text.secondary};
  height: 100%;
  width: 100%;
  align-items: center;
  @media (max-width: 920px) {
    font-size: 30px;
    .br {
      display: none;
    }
  }

`;

export const BemVindo = styled.h1`
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  font-size: 25px;
  color: ${({ theme }) => theme.palette.text.primary};
  width: 100%;
  align-items: auto;
  text-shadow: 0 4px 8px rgba(10, 10, 10, 0.403);
`;

export const Text = styled.p`
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  font-size: 17px;
  color: ${({ theme }) => theme.palette.text.primary};
  width: 100%;
  align-items: auto;

  @media (max-width: 920px) {
    font-size: 14px;

  }

`;

export const Entrar = styled.button`
  background-color: ${({ theme }) => theme.palette.button.home};
  border-radius: 10px;
  width: 45%;
  height: 10%;
  border: none;
  box-shadow: 0 4px 8px rgba(10, 10, 10, 0.403);
  color: ${({ theme }) => theme.palette.text.secondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semiBold};
  font-size: 100%;
  cursor: pointer;
  transition: all 0.5s ease;
  &:hover {
    background-color: #a084cf;
  }
`;
