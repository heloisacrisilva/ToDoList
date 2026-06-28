import { motion } from "framer-motion";
import styled from "styled-components";

export const ModalBackdrop = styled(motion.div)`
  width: 100vw;
  height: 100vh;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ModalContainer = styled(motion.div)`
  background-color: white;
  padding: 0.1rem 0.3rem;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 1001;
  max-width: 50rem;
  width: 90%;
  min-width: 20rem;

  @media (max-width: 500px) {
    width: 100%;
    height: 100%;
    border-radius: 0;
  }
`;

export const ContentContainer = styled.div`
  padding: 0 1rem 1rem 1rem;
  height: 100%;

`;

export const CloseButtonContainer = styled.div`
  position: relative;
  top: 0;
  width: 100%;
  display: flex;
  justify-content: flex-end;
  padding: 0.1rem 0.3rem;
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #333;

  &:hover {
    scale: 1.1;
  }
`;
