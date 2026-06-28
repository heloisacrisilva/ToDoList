import styled from "styled-components";

export const Background = styled.div`
  background: ${({ theme }) => theme.palette.backgrounds.dashboard};
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 2rem;
  padding: 1rem;
`;

export const Main = styled.div`
  height: 100%;
  width: 72%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem;
  @media (max-width: 920px) {
    justify-content: flex-start;
    width: 99%;
  }
`;

export const DashboardBody = styled.div`
  width: 100%;
  height: 80%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
