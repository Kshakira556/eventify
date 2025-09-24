import RegistrationForm from "../forms/RegistrationForm";
import RegistrationsList from "../tables/RegistrationsList";
import { useRegistrations } from "../context/registrationHelpers";

export default function RegistrationPage() {
  const { registrations } = useRegistrations();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Eventify Registration</h1>
      <RegistrationForm />
      {/* Pass all registrations including inactive */}
      <RegistrationsList registrations={registrations} />
    </div>
  );
}
