import React from 'react';
import { classNames } from '../../utils/helpers';
import { MATCH_STATUS } from '../../constants';
import './ui.css';

const CLASS_BY_BUCKET = {
  [MATCH_STATUS.LIVE]: 'gp-badge-live',
  [MATCH_STATUS.UPCOMING]: 'gp-badge-upcoming',
  [MATCH_STATUS.FINISHED]: 'gp-badge-finished',
};

function Badge({ bucket, children, className }) {
  return (
    <span className={classNames('gp-badge', CLASS_BY_BUCKET[bucket], className)}>
      {bucket === MATCH_STATUS.LIVE && <span className="gp-live-dot" aria-hidden="true" />}
      {children}
    </span>
  );
}

export default React.memo(Badge);
