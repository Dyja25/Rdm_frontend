import Drawer from "antd/lib/drawer";
import styled from "styled-components";

const StyledDrawer = styled(Drawer)`
  font-family: ${({ theme }) => theme.tokens?.typography?.family || "Barlow, sans-serif"};
  .ant-drawer-content-wrapper { max-width: 100vw; }
  .ant-drawer-content, .ant-drawer-body {
    background: ${({ theme }) => theme.backgroundColor || "#fff"};
    color: ${({ theme }) => theme.color || "#0f172a"};
  }
  .ant-drawer-header {
    padding: 20px 24px;
    background: ${({ theme }) => theme.backgroundColor || "#fff"};
    border-bottom: 1px solid ${({ theme }) => theme.borderColor || "#e5e7eb"};
    box-shadow: none;
  }
  .ant-drawer-title {
    color: ${({ theme }) => theme.titleColor || "#0f172a"};
    font-size: 20px;
    font-weight: 700;
    line-height: 1.4;
  }
  .ant-drawer-close { color: ${({ theme }) => theme.subTitleColor || "#64748b"}; }
  .ant-drawer-body { padding: 24px; font-size: 14px; line-height: 1.6; }
  .ant-drawer-header-title { min-width: 0; min-height: 32px; }
  @media (max-width: 680px) {
    .ant-drawer-header, .ant-drawer-body { padding: 16px; }
  }
`;
export default StyledDrawer;
