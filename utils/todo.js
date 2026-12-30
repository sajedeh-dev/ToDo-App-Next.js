// The first 4 bytes of a MongoDB id hold its creation time in seconds
export const createdAt = ({ _id }) =>
  parseInt(String(_id).slice(0, 8), 16) * 1000;

// Todos saved before `order` existed fall back to their creation time
export const orderOf = (todo) => todo.order ?? createdAt(todo);

// Order value that places a todo at `index` in `list` (without that todo in it)
export function orderAt(list, index) {
  const prev = list[index - 1];
  const next = list[index];
  if (prev && next) return (orderOf(prev) + orderOf(next)) / 2;
  if (prev) return orderOf(prev) + 1000;
  if (next) return orderOf(next) - 1000;
  return Date.now();
}
