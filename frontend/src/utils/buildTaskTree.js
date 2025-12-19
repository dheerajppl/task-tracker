export const buildTaskTree = (tasks) => {
  const map = {};
  const roots = [];

  tasks.forEach(task => {
    map[task._id] = { ...task, children: [] };
  });

  tasks.forEach(task => {
    if (task.parentTaskId) {
      map[task.parentTaskId]?.children.push(map[task._id]);
    } else {
      roots.push(map[task._id]);
    }
  });

  return roots;
};
