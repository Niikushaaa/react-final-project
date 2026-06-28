import { useEffect, useState } from "react";
import { getUsers } from "../api/api.js";
import Modal from "../components/Modal.jsx";
import UserCard from "../components/UserCard.jsx";
import { useAppContext } from "../context/AppContext.jsx";

function Users() {
  const { text } = useAppContext();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (apiError) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  return (
    <section className="page page-animation">
      <div className="page-heading">
        <h1>{text.usersTitle}</h1>
        <p>{text.usersSubtitle}</p>
      </div>

      {loading && <p className="status-message">{text.loading}</p>}
      {error && <p className="status-message error-message">{text.error}</p>}

      {!loading && !error && (
        <div className="grid">
          {users.map((user) => (
            <UserCard key={user.id} user={user} onOpen={setSelectedUser} />
          ))}
        </div>
      )}

      <Modal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </section>
  );
}

export default Users;
