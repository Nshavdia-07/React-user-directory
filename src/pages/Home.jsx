import { Link } from 'react-router-dom'
import heroImage from '../assets/modern_technology_workspace_sleek_laptop_on_a_minimalist_desk_bright_and_airy.png'
import './Home.css'

function Home() {
  return (
    <section className="home">
      <div className="home__content">
        <h1 className="home__title">
          Welcome to <span className="home__title-accent">UserHub</span>
        </h1>
        <p className="home__description">
          The ultimate platform for managing and discovering your team&apos;s
          talent. Centralize your organization&apos;s directory with powerful
          synchronization and real-time updates.
        </p>
        <Link to="/users" className="home__cta">
          View Users
        </Link>
      </div>

      <div className="home__visual">
        <div className="home__image-wrapper">
          <img
            src={heroImage}
            alt="Modern technology workspace with a sleek laptop on a minimalist desk"
            className="home__image"
          />
        </div>
      </div>
    </section>
  )
}

export default Home
