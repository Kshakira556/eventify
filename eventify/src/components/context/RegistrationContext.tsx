import { useState, useEffect, type ReactNode } from "react";
import { RegistrationContext, type Registration } from "../context/registrationHelpers";

interface Props {
  children: ReactNode;
}

export function RegistrationProvider({ children }: Props) {
  const [registrations, setRegistrations] = useState<Registration[]>([]);

  useEffect(() => {
    fetch("http://localhost:8000/registrations")
      .then(res => res.json())
      .then((data: Registration[]) =>
        setRegistrations(data.map(r => ({ ...r, active: r.active ?? true }))) // keep all
      )
      .catch(err => console.error("Failed to load registrations:", err));
  }, []);

  const addRegistration = async (registration: Omit<Registration, "id" | "active" | "createdAt">) => {
    const tempEntry: Registration = {
      ...registration,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      active: true,
    };
    setRegistrations(prev => [...prev, tempEntry]);

    try {
      const res = await fetch("http://localhost:8000/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: tempEntry.name,
          email: tempEntry.email,
          event: tempEntry.event,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        console.error("Failed to add registration:", data.error);
        setRegistrations(prev => prev.filter(r => r.id !== tempEntry.id));
      } else {
        setRegistrations(prev =>
          prev.map(r => (r.id === tempEntry.id ? data.registration : r))
        );
      }
    } catch (err) {
      console.error("Failed to save registration:", err);
      setRegistrations(prev => prev.filter(r => r.id !== tempEntry.id));
    }
  };

  const updateRegistration = async (id: string, updates: Partial<Registration>) => {
    try {
      const res = await fetch(`http://localhost:8000/registrations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      const data = await res.json();
      if (res.ok && data.registration) {
        setRegistrations(prev =>
          prev.map(r => (r.id === id ? data.registration : r))
        );
      } else {
        console.error("Failed to update registration:", data.error);
      }
    } catch (err) {
      console.error("Failed to update registration:", err);
    }
  };

  const deleteRegistration = (id: string) => updateRegistration(id, { active: false });
  const reactivateRegistration = (id: string) => updateRegistration(id, { active: true });
  const editRegistration = (updated: Registration) => updateRegistration(updated.id, updated);

  return (
    <RegistrationContext.Provider
      value={{ registrations, addRegistration, deleteRegistration, editRegistration, reactivateRegistration }}
    >
      {children}
    </RegistrationContext.Provider>
  );
}
