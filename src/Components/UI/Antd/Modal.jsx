import Modal from "antd/lib/modal";
import styled from "styled-components";

const StyledModal = styled(Modal).attrs({ className: 'rdm-inherited-modal' })`
  max-width: calc(100vw - 32px);
  font-family: ${({ theme }) => theme.tokens?.typography?.family || "Barlow, sans-serif"};
  .ant-modal-content {
    padding: 0;
    overflow: hidden;
    background: ${({ theme }) => theme.backgroundColor || "#fff"};
    color: ${({ theme }) => theme.color || "#0f172a"};
    border: 1px solid ${({ theme }) => theme.borderColor || "#e5e7eb"};
    border-radius: ${({ modalBorderRadius }) => modalBorderRadius || "16px"};
  }
  .ant-modal-header {
    margin: 0;
    padding: 20px 56px 20px 24px;
    background: ${({ theme }) => theme.backgroundColor || "#fff"};
    border-bottom: 1px solid ${({ theme }) => theme.borderColor || "#e5e7eb"};
  }
  .ant-modal-title {
    margin: 0;
    color: ${({ theme }) => theme.titleColor || "#0f172a"};
    font-size: 20px;
    font-weight: 700;
    line-height: 1.4;
  }
  .ant-modal-close, .ant-modal-close-x {
    color: ${({ theme }) => theme.subTitleColor || "#64748b"};
  }
  .ant-modal-body {
    max-height: calc(100dvh - 180px);
    overflow-y: auto;
    padding: 24px;
    color: ${({ theme }) => theme.color || "#0f172a"};
    font-size: 14px;
    line-height: 1.6;
  }
  .ant-modal-footer {
    margin: 0;
    padding: 16px 24px;
    border-top: 1px solid ${({ theme }) => theme.borderColor || "#e5e7eb"};
    background: ${({ theme }) => theme.backgroundColor || "#fff"};
  }
  @media (max-width: 680px) {
    max-width: calc(100vw - 20px);
    .ant-modal-header { padding: 16px 48px 16px 20px; }
    .ant-modal-body { padding: 16px; }
  }
`;
export default StyledModal;
