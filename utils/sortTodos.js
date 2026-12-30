import { orderOf } from "./todo";

// Groups todos by status, each group in board order
function sortTodos(todos) {
  const sortedData = {};
  [...todos]
    .sort((a, b) => orderOf(a) - orderOf(b))
    .forEach((todo) => {
      if (!sortedData[todo.status]) sortedData[todo.status] = [];
      sortedData[todo.status].push(todo);
    });

  return sortedData;
}

export { sortTodos };
