import React from 'react';
import { classNames } from '../../utils/helpers';
import './ui.css';

function Tabs({ tabs, active, onChange }) {
  return (
    <div className="gp-tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          role="tab"
          aria-selected={active === tab.value}
          className={classNames('gp-tab', active === tab.value && 'active')}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default React.memo(Tabs);
