type User = {
  id: string;
  name: string;
  password: string;
  familyId: string;
  completedTasksNumber: number;
};

export const TEMPORARY_USERS: User[] = [
  {
    id: "1",
    name: "Martinica",
    password: "ok",
    familyId: "1",
    completedTasksNumber: 5,
  },
  {
    id: "2",
    name: "Ben",
    password: "ok",
    familyId: "1",
    completedTasksNumber: 5,
  },
  {
    id: "3",
    name: "Peppa",
    password: "ok",
    familyId: "1",
    completedTasksNumber: 5,
  },
  {
    id: "4",
    name: "Johnny",
    password: "ok",
    familyId: "1",
    completedTasksNumber: 5,
  },
  {
    id: "5",
    name: "Bob",
    password: "ok",
    familyId: "1",
    completedTasksNumber: 5,
  },
];
