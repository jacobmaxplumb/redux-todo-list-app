import {
  useGetTodosQuery,
  useMarkTodoAsCompletedMutation,
} from "../state/todoListApi";

export const TodoList = () => {
  const { data: todos, isLoading } = useGetTodosQuery();
  const [markCompleted] = useMarkTodoAsCompletedMutation();
  return (
    <div>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div>
          {todos.map((todo) => (
            <div
              style={{ textDecoration: todo.completed ? "line-through" : "" }}
              key={todo.id}
              onClick={() => markCompleted(todo.id)}
            >
              {todo.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
