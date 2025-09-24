import { createContext, useContext } from "react";

// --- Types
export interface Registration {
  id: string;
  name: string;
  email: string;
  event: string;
  createdAt: string;
  active?: boolean;
}

export interface RegistrationContextType {
  registrations: Registration[];
  addRegistration: (r: Omit<Registration, "id" | "active" | "createdAt">) => Promise<void>;
  deleteRegistration: (id: string) => void;
  editRegistration: (r: Registration) => void;
  reactivateRegistration: (id: string) => void;
}

// --- Context only
export const RegistrationContext = createContext<RegistrationContextType | undefined>(undefined);

// --- Hook
export const useRegistrations = () => {
  const context = useContext(RegistrationContext);
  if (!context) throw new Error("useRegistrations must be used within a RegistrationProvider");
  return context;
};
