import { type Registration, useRegistrations } from "../context/registrationHelpers";

interface Props {
  registrations?: Registration[];
  isAdmin?: boolean;
}

export default function RegistrationsList({ registrations, isAdmin = false }: Props) {
  const {
    registrations: contextRegistrations,
    deleteRegistration,
    editRegistration,
    reactivateRegistration,
  } = useRegistrations();

  const list = registrations || contextRegistrations;

  const handleEdit = (r: Registration) => {
    const newName = prompt("Edit name:", r.name);
    const newEmail = prompt("Edit email:", r.email);
    const newEvent = prompt("Edit event:", r.event);

    if (newName && newEmail && newEvent) {
      editRegistration({ ...r, name: newName, email: newEmail, event: newEvent });
    }
  };

  const handleView = (r: Registration) => {
    alert(
      `Name: ${r.name}\nEmail: ${r.email}\nEvent: ${r.event}\nRegistered At: ${new Date(r.createdAt).toLocaleString()}`
    );
  };

  if (!list || list.length === 0) return <p>No registrations yet.</p>;

  return (
    <div className="max-w-md mx-auto mt-6 p-4 border rounded shadow bg-white w-full">
      <h2 className="text-xl font-bold mb-4">All Registrations</h2>
      <ul className="space-y-2">
        {list
          .slice()
          .sort((a, b) => {
            // Active first, then sort by creation date
            if (a.active === b.active) {
              return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            }
            return a.active ? -1 : 1;
          })
          .map((r: Registration) => (
            <li
              key={r.id}
              className={`p-2 border rounded flex justify-between items-center ${
                r.active === false ? "opacity-50 bg-gray-100" : ""
              }`}
            >
              <div>
                <strong>{r.name}</strong>
                {!r.active && <span className="ml-2 text-sm text-red-600 font-medium">Inactive</span>}
                ({r.email}) — {r.event} <br />
                <small>{new Date(r.createdAt).toLocaleString()}</small>
              </div>

              {isAdmin && (
                <div className="flex gap-2">
                  {r.active ? (
                    <>
                      <button className="text-blue-600 hover:text-blue-800" onClick={() => handleView(r)}>View</button>
                      <button className="text-green-600 hover:text-green-800" onClick={() => handleEdit(r)}>Edit</button>
                      <button className="text-red-600 hover:text-red-800" onClick={() => deleteRegistration(r.id)}>Delete</button>
                    </>
                  ) : (
                    <button className="text-purple-600 hover:text-purple-800" onClick={() => reactivateRegistration(r.id)}>Reactivate</button>
                  )}
                </div>
              )}
            </li>
          ))}
      </ul>
    </div>
  );
}
