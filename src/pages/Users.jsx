import { useEffect, useMemo, useState } from 'react'
import UserCard from '../components/UserCard'
import './Users.css'

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'
const PAGE_SIZE = 8

function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch(USERS_URL)

        if (!response.ok) {
          throw new Error('Failed to fetch users')
        }

        const data = await response.json()
        setUsers(
          data.map((user) => ({
            name: user.name,
            username: user.username,
            email: user.email,
            city: user.address?.city ?? '',
          })),
        )
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) {
      return users
    }

    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.username.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.city.toLowerCase().includes(query),
    )
  }, [users, search])

  const visibleUsers = filteredUsers.slice(0, visibleCount)
  const hasMore = visibleCount < filteredUsers.length

  function handleSearchChange(event) {
    setSearch(event.target.value)
    setVisibleCount(PAGE_SIZE)
  }

  function handleLoadMore() {
    setVisibleCount((count) => count + PAGE_SIZE)
  }

  return (
    <section className="users">
      <div className="users__search-wrapper">
        <svg
          className="users__search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          className="users__search"
          placeholder="Search directory..."
          value={search}
          onChange={handleSearchChange}
          aria-label="Search directory"
        />
      </div>

      {loading && <p className="users__message">Loading users...</p>}
      {error && <p className="users__message users__message--error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="users__grid">
            {visibleUsers.map((user) => (
              <UserCard key={user.username} user={user} />
            ))}
          </div>

          {visibleUsers.length === 0 && (
            <p className="users__message">No users match your search.</p>
          )}

          {hasMore && (
            <div className="users__actions">
              <button
                type="button"
                className="users__load-more"
                onClick={handleLoadMore}
              >
                Load More Users
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default Users
