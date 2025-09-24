import RegistrationForm from "../components/forms/RegistrationForm.tsx";
import RegistrationsList from "../components/tables/RegistrationsList.tsx";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Eventify Registration</h1>
      <RegistrationForm />
      <RegistrationsList />
    </div>
  );
}
