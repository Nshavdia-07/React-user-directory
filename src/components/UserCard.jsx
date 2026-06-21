import './UserCard.css'

function UserCard({ user }) {
  return (
    <article className="user-card">
      <div className="user-card__header">
        <img
          src={`https://i.pravatar.cc/150?u=${user.username}`}
          alt=""
          className="user-card__avatar"
        />
        <h2 className="user-card__name">{user.name}</h2>
        <p className="user-card__username">@{user.username}</p>
      </div>

      <hr className="user-card__divider" />

      <div className="user-card__details">
        <p className="user-card__detail">
          <svg
            className="user-card__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m2 7 10 7 10-7" />
          </svg>
          {user.email}
        </p>
        <p className="user-card__detail">
          <svg
            className="user-card__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10z" />
            <circle cx="12" cy="11" r="2.5" />
          </svg>
          {user.city}
        </p>
      </div>
    </article>
  )
}

export default UserCard
