import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { TaskCounter } from '../components/TaskCounter';

beforeEach(cleanup);

describe('<TaskCounter />', () => {
  it('renders the task counter with the correct count', () => {
    const { queryByTestId } = render(<TaskCounter count={5} />);
    expect(queryByTestId('task-counter')).toBeTruthy();
    expect(queryByTestId('task-counter').textContent).toBe('5');
  });

  it('renders zero count', () => {
    const { queryByTestId } = render(<TaskCounter count={0} />);
    expect(queryByTestId('task-counter').textContent).toBe('0');
  });

  it('renders large count', () => {
    const { queryByTestId } = render(<TaskCounter count={99} />);
    expect(queryByTestId('task-counter').textContent).toBe('99');
  });
});
