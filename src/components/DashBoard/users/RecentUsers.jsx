import { useEffect, useState } from "react";
import { FiMoreHorizontal, FiUser } from "react-icons/fi";
import GetAllUsers from "./usersfunctions/GetAllUsers";
import GitSingleUser from "./usersfunctions/GitSingleUser";
const RecentUsers = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await GetAllUsers();
        setUsers(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);
  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error}</p>;
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border p-5">
        <div>
          <h2 className="text-3xl font-bold text-text-primary">Users</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Latest registered customers
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="bg-surface-muted text-xs font-bold uppercase tracking-wide text-text-secondary">
              <th className="px-5 py-4">User</th>
              <th className="px-5 py-4">Registration Date</th>
              <th className="px-5 py-4">Phone No.</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user._id}
                className="border-t border-border transition hover:bg-surface-muted/50"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-section-bg text-brand-primary">
                      <FiUser size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-text-primary">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="mt-1 text-xs text-text-secondary">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-4 text-sm text-text-secondary">
                  {new Date(user.createdAt).toLocaleDateString("en-GB")}
                </td>

                <td className="px-5 py-4 text-sm text-text-secondary">
                  {user.phone}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      user.role === "User"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>

                <td className="px-5 py-4 text-right">
                  <button
                    onClick={() => setSelectedUser(user)}
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-primary transition hover:bg-section-bg"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedUser && (
        <GitSingleUser
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </section>
  );
};

export default RecentUsers;
