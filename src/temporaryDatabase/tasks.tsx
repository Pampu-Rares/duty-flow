type Task = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
};

export const TEMPORARY_TASKS: Task[] = [
  {
    id: "1",
    title: "Duceti gunoiul",
    description: "Peppa a fost lenesa. Trebuie sa ne ocupam si de asta",
    completed: false,
  },
  {
    id: "2",
    title: "Spalati vasele",
    description: "Sunt in chiuveta",
    completed: true,
  },
  {
    id: "3",
    title: "Verificati masina de spalat",
    description: "Sunt multe haine acolo",
    completed: false,
  },
];
