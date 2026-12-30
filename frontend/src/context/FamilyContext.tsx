import { TEMPORARY_FAMILY } from "../temporaryDatabase/family";
import { TEMPORARY_USERS } from "../temporaryDatabase/users";
import { createContext, ReactNode, useContext, useState } from "react";

type User = {
  id: string;
  name: string;
  password: string;
  familyId: string;
  completedTasksNumber: number;
};

type Family = {
  id: string;
  memberIds: string[];
  taskIds: string[];
};

interface familyContextType {
  user: User | null;
  family: Family | null;
  logIn: (username: string, password: string) => boolean;
  logOut: () => void;
  joinFamily: (familyId: string) => boolean;
  leaveFamily: (familyId: string) => void;
}

const FamilyContext = createContext<familyContextType | null>(null);

export function FamilyProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [family, setFamily] = useState<Family | null>(null);

  const logIn = (username: string, password: string): boolean => {
    const foundUser = TEMPORARY_USERS.find((databaseUser: User) => {
      if (
        databaseUser.name === username &&
        databaseUser.password === password
      ) {
        return databaseUser;
      }
    });
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const logOut = () => {
    setUser(null);
  };
  /* joinFamily and leaveFamily are temporary functions until i start work on the database */
  const joinFamily = (familyId: string): boolean => {
    if (!user) return false;
    const foundFamily = TEMPORARY_FAMILY.find(
      (family: Family) => family.id === familyId,
    );
    if (foundFamily) {
      const updatedFamily: Family = {
        ...foundFamily,
        memberIds: [...foundFamily.memberIds, user.id],
      };
      setFamily(updatedFamily);
      family?.memberIds.push(user.id);
      return true;
    }
    return false;
  };
  /* joinFamily and leaveFamily are temporary functions until i start work on the database */
  const leaveFamily = (familyId: string) => {
    if (!user || !family) return false;
    setFamily(null);
  };

  return (
    <FamilyContext.Provider
      value={{ user, family, logIn, logOut, joinFamily, leaveFamily }}
    >
      {children}
    </FamilyContext.Provider>
  );
}

export function useFamilyContext() {
  const context = useContext(FamilyContext);
  if (!context)
    throw new Error("FamilyContext must be used inside FamilyProvider");
  return context;
}
