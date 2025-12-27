export type User = {
  id: number;
  name: string;
  email: string;
};

let users: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
];
let nextId = users.length + 1;

export const listUsers = (): User[] => users;

export const getUser = (id: number): User | undefined => users.find((u) => u.id === id);

export const createUser = (input: Pick<User, 'name' | 'email'>): User => {
  const user: User = { id: nextId++, ...input };
  users.push(user);
  return user;
};

export const updateUser = (
  id: number,
  input: Partial<Pick<User, 'name' | 'email'>>,
): User | undefined => {
  const existing = getUser(id);
  if (!existing) return undefined;
  users = users.map((u) => (u.id === id ? { ...u, ...input } : u));
  return getUser(id);
};

export const deleteUser = (id: number): boolean => {
  const exists = users.some((u) => u.id === id);
  users = users.filter((u) => u.id !== id);
  return exists;
};
