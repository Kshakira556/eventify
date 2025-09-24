import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { useRegistrations } from "../context/registrationHelpers";

export default function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [eventName, setEventName] = useState("React Workshop");
  const [success, setSuccess] = useState(false);

  const { addRegistration } = useRegistrations();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return alert("Please fill in all required fields.");

    try {
      await addRegistration({ name, email, event: eventName });

      setSuccess(true);
      setName("");
      setEmail("");
      setEventName("React Workshop");
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      alert("Server is not available.");
    }
  };

  return (
    <div className="max-w-md w-full p-6 border rounded shadow bg-white">
      {success && <p className="text-green-600 mb-4">Registration successful!</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <Input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label className="flex flex-col gap-1">
          Event
          <select className="p-2 border rounded" value={eventName} onChange={e => setEventName(e.target.value)}>
            <option>React Workshop</option>
            <option>Vue Workshop</option>
            <option>Deno Meetup</option>
          </select>
        </label>
        <Button type="submit">Register</Button>
      </form>
    </div>
  );
}
