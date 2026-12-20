import './App.css'

function App() {
  const services = [
    { name: 'Apache Server', port: '8081', status: 'Running' },
    { name: 'Nginx Server', port: '8082', status: 'Running' },
    { name: 'React Frontend', port: '5173', status: 'Running' }
  ]

  return (
    <main className="dashboard">
      <header>
        <p className="eyebrow">DEVOPS ASSIGNMENT</p>
        <h1>Deployment Dashboard</h1>
        <p>Containerized web services powered by Docker and React.</p>
      </header>

      <section className="summary">
        <h2>Service Overview</h2>
        <div className="cards">
          {services.map((service) => (
            <article className="card" key={service.name}>
              <span className="status">● {service.status}</span>
              <h3>{service.name}</h3>
              <p>Port: {service.port}</p>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <p>Built with React, Vite and Docker</p>
        <p>Ubuntu 24.04 LTS | DevOps Project</p>
      </footer>
    </main>
  )
}

export default App
