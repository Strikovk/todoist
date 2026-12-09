import React from 'react';
import PropTypes from 'prop-types';

export const TaskCounter = ({ count }) => (
  <span className="task-counter" data-testid="task-counter">
    {count}
  </span>
);

TaskCounter.propTypes = {
  count: PropTypes.number.isRequired,
};
