import { useAppContext } from "../context/AppContext.jsx";

function UserCard({ user, onOpen }) {
  const { favorites, toggleFavorite, text } = useAppContext();
  const isFavorite = favorites.some((item) => item.id === user.id);

  return (
    <article className="user-card">
      <div className="avatar">{user.name.charAt(0)}</div>
      <h3>{user.name}</h3>
      <p>@{user.username}</p>
      <p>{user.email}</p>
      <p>{user.address.city}</p>

      <div className="card-actions">
        {onOpen && (
          <button type="button" onClick={() => onOpen(user)}>
            {text.details}
          </button>
        )}

        <button type="button" className="secondary-btn" onClick={() => toggleFavorite(user)}>
          {isFavorite ? text.remove : text.add}
        </button>
      </div>
    </article>
  );
}

export default UserCard;
