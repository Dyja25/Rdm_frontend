import 'react';
import styled from 'styled-components';
const Container = styled.main`width:100%;min-height:100%;padding:${({compact})=>compact?'16px':'22px'};background:${({theme})=>theme.applicationBackground||'#f6f8fb'};@media(max-width:768px){padding:14px;}`;
function PageContainer({children,compact=false,className='',...rest}){return <Container compact={compact} className={`rdm-page-container ${className}`} {...rest}>{children}</Container>}
export default PageContainer;
