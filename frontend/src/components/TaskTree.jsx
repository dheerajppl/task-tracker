import { buildTaskTree } from "../utils/buildTaskTree";
import TaskNode from "./TaskNode";

export default function TaskTree({ tasks, refresh, projectId }) {
  console.log("Building task tree with tasks:", tasks);
  const tree = buildTaskTree(tasks);

  return (
    <>
      {tree.map(task => (
        <TaskNode
          key={task._id}
          task={task}
          refresh={refresh}
          projectId={projectId}
        />
      ))}
    </>
  );
}
