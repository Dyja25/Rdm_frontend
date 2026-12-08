import 'react';
import { Empty } from 'antd';
import styled from 'styled-components';
const Wrap=styled.div`padding:32px 18px;display:flex;justify-content:center;`;
function EmptyState({title='Geen gegevens gevonden',description,action}){return <Wrap><Empty description={description||title}>{action}</Empty></Wrap>}
export default EmptyState;
