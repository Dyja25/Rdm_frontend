import 'react';
import styled from 'styled-components';
const Section=styled.section`padding:18px;background:${({theme})=>theme.backgroundColor||'#fff'};border:1px solid ${({theme})=>theme.borderColor||'#e5e7eb'};border-radius:16px;margin-bottom:16px;`;const Title=styled.h3`margin:0 0 4px;font-size:15px;font-weight:800;color:${({theme})=>theme.titleColor||'#0f172a'};`;const Description=styled.p`margin:0 0 14px;font-size:13px;color:${({theme})=>theme.subTitleColor||'#64748b'};`;
function FormSection({title,description,children}){return <Section>{title?<Title>{title}</Title>:null}{description?<Description>{description}</Description>:null}{children}</Section>}
export default FormSection;
