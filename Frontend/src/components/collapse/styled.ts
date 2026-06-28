import { motion } from "framer-motion";
import styled from "styled-components";

export const CollapseContainer = styled.div`
  border-radius: 0.5rem;
  overflow: hidden;
  width: 100%;
`;

export const CollapseHeader = styled.div`
  background-color: #e5e5e5;
  padding: 0.8rem;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #ccc;
  width: 100%;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  font-family: ${({ theme }) => theme.typography.fontFamily.secondary}; 

`;

export const ArrowIcon = styled(motion.span)`
  display: inline-block;
  transform-origin: center;
`;

export const CollapseContent = styled(motion.div)`
  overflow: hidden;
  padding: 0.8rem;
  border-bottom: 1px solid #ccc;
`;