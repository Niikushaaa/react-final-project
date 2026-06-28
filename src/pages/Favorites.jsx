import UserCard from "../components/UserCard.jsx";
import { useAppContext } from "../context/AppContext.jsx";

function Favorites() {
  const { favorites, text } = useAppContext();

  return (
    <section className="page page-animation">
      <div className="page-heading">
        <h1>{text.favoritesTitle}</h1>
      </div>

      {favorites.length === 0 ? (
        <p className="status-message">{text.favoritesEmpty}</p>
      ) : (
        <div className="grid">
          {favorites.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;
