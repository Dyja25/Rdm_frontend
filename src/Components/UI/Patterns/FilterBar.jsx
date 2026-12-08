import 'react';
import styled from 'styled-components';
const Bar=styled.div`display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:12px;margin-bottom:16px;background:${({theme})=>theme.backgroundColor||'#fff'};border:1px solid ${({theme})=>theme.borderColor||'#e5e7eb'};border-radius:16px;box-shadow:0 4px 14px rgba(15,23,42,.04);`;
function FilterBar({children,actions,className=''}){return <Bar className={`rdm-filter-bar ${className}`}><div style={{display:'flex',gap:10,flexWrap:'wrap',alignItems:'center'}}>{children}</div>{actions?<div style={{display:'flex',gap:10,flexWrap:'wrap',alignItems:'center'}}>{actions}</div>:null}</Bar>}
export default FilterBar;
