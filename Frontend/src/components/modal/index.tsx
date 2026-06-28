import React from "react";
import * as S from "./styled"; 
import { motion } from "framer-motion";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  if (!isOpen) return;

  return (
    <S.ModalBackdrop
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <S.ModalContainer
        as={motion.div}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -30, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <S.CloseButtonContainer>
          <S.CloseButton onClick={onClose}>&times;</S.CloseButton>
        </S.CloseButtonContainer>
        <S.ContentContainer>{children}</S.ContentContainer>
      </S.ModalContainer>
    </S.ModalBackdrop>
  );
};

export default Modal;
