import { Children, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Tabs } from 'antd';
import './DossierTabs.css';

// Keep the complete dossier navigation visible on desktop; let AntD provide
// its keyboard-accessible horizontal overflow menu on smaller screens.
export default function DossierTabs({ items, children, className = '', label = 'Dossieronderdelen', tabPosition, ...tabProps }) {
  const [compact, setCompact] = useState(() => typeof window === 'undefined' || window.matchMedia('(max-width: 920px)').matches);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 920px)');
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const inherited = [];
  Children.forEach(children, child => { if (child) inherited.push({ ...child.props, key: child.key, label: child.props.tab, children: child.props.children }); });
  const sections = items || inherited;
  return <Tabs {...tabProps} className={`rdm-dossier-tabs ${className}`} aria-label={label} tabPosition={tabPosition || (compact ? 'top' : 'left')} items={sections} />;
}

DossierTabs.propTypes = { items: PropTypes.array, children: PropTypes.node, label: PropTypes.string, className: PropTypes.string, tabPosition: PropTypes.oneOf(["top", "left"]) };
