import 'react';
import styled from 'styled-components';
const Wrapper=styled.div`width:100%;overflow-x:auto;border-radius:16px;.ant-table-wrapper,.ant-table{min-width:${({minWidth})=>minWidth||'760px'};}`;
function ResponsiveTableWrapper({children,minWidth,className=''}){return <Wrapper minWidth={minWidth} className={`rdm-responsive-table ${className}`}>{children}</Wrapper>}
export default ResponsiveTableWrapper;
