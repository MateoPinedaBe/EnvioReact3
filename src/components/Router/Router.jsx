import { Routes, Route, NavLink } from 'react-router-dom'

import { Home } from '../pages/Home/Home.jsx'
import { Form } from '../pages/Form/Form.jsx'

export function Router() {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
                <NavLink className="navbar-brand" to="/">
                    GestionApp
                </NavLink>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-target="#navbarNav"
                    aria-controls="#navbarNav"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} to="/home">
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} to="/form">
                                Form
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </nav>

            <section className="container p-5">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/form" element={<Form />} />
                    <Route path="/home" element={<Home />} />
                </Routes>
            </section>
        </>
    )
}