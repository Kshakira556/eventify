import { useState } from "react";
import { useRegistrations } from "../context/registrationHelpers";
import RegistrationsList from "../tables/RegistrationsList";

export default function AdminDashboard() {
  const { registrations } = useRegistrations();
  const [search, setSearch] = useState("");
  const [filterEvent, setFilterEvent] = useState("");

  // Filter and search registrations (include inactive)
  const filteredRegistrations = registrations
    .filter(r =>
        (!filterEvent || r.event === filterEvent) &&
        (r.name.toLowerCase().includes(search.toLowerCase()) ||
         r.email.toLowerCase().includes(search.toLowerCase()))
    );

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gray-100 p-4 w-full max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Filters */}
      <div className="flex gap-4 mb-4 w-full">
        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="p-2 border rounded flex-1"
        />
        <label className="flex flex-col gap-1">
          Event
          <select
            value={filterEvent}
            onChange={e => setFilterEvent(e.target.value)}
            className="p-2 border rounded"
          >
            <option value="">All Events</option>
            <option value="React Workshop">React Workshop</option>
            <option value="Vue Workshop">Vue Workshop</option>
            <option value="Deno Meetup">Deno Meetup</option>
          </select>
        </label>
      </div>

      {/* Registrations List */}
      <RegistrationsList registrations={filteredRegistrations} isAdmin />
    </div>
  );
}