type Family = {
  id: string;
  memberIds: string[];
  taskIds: string[];
};

export const TEMPORARY_FAMILY: Family[] = [
  { id: "1", memberIds: ["1", "2", "3", "4", "5"], taskIds: ["1", "2", "3"] },
];
