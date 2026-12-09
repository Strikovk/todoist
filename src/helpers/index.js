import moment from 'moment';
import { collatedTasks } from '../constants';

export const getTitle = (projects, projectId) =>
  projects.find(project => project.projectId === projectId);

export const getCollatedTitle = (projects, key) =>
  projects.find(project => project.key === key);

export const collatedTasksExist = selectedProject =>
  collatedTasks.find(task => task.key === selectedProject);

export const generatePushId = (() => {
  const PUSH_CHARS =
    '-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz';

  const lastRandChars = [];

  return function() {
    let now = new Date().getTime();

    const timeStampChars = new Array(8);
    for (var i = 7; i >= 0; i--) {
      timeStampChars[i] = PUSH_CHARS.charAt(now % 64);
      now = Math.floor(now / 64);
    }

    let id = timeStampChars.join('');

    for (i = 0; i < 12; i++) {
      id += PUSH_CHARS.charAt(lastRandChars[i]);
    }

    return id;
  };
})();

export const formatTaskDate = (dateString, referenceDate = null) => {
  if (!dateString) {
    return '';
  }

  const taskDate = moment(dateString, 'DD/MM/YYYY');
  const today = referenceDate
    ? moment(referenceDate, 'DD/MM/YYYY').startOf('day')
    : moment().startOf('day');
  const tomorrow = today.clone().add(1, 'day');
  const dayAfterTomorrow = today.clone().add(2, 'days');

  if (taskDate.isSame(today, 'day')) {
    return 'Today';
  }

  if (taskDate.isSame(tomorrow, 'day')) {
    return 'Tomorrow';
  }

  if (taskDate.isSame(dayAfterTomorrow, 'day')) {
    return 'In 2 days';
  }

  const daysFromNow = taskDate.diff(today, 'days');

  if (daysFromNow > 0 && daysFromNow <= 7) {
    return `In ${daysFromNow} days`;
  }

  if (daysFromNow < 0) {
    return 'Overdue';
  }

  return taskDate.format('DD/MM/YYYY');
};
