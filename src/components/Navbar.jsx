import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'
import { setRole } from '../transactions/uiSlice'
import { toggleDarkMode } from '../transactions/uiSlice'

function Navbar() {
    const dispatch = useDispatch()
    const role = useSelector((state) => state.ui.role)
    const darkMode = useSelector((state) => state.ui.darkMode)
    const handleToggleRole = () =>{
        const newRole = role ==="user" ? "admin": "user"
        dispatch(setRole(newRole))
    }
    return (
    <div>
        <nav className='navbar'>
            <h2>Finance Tracker</h2>

            <div className="nav-link">
                <NavLink to='/'>Dashboard</NavLink>
                <NavLink to='/transactions'>Transactions</NavLink>
                <NavLink to='/insights'>Insights</NavLink>
            </div>
            <div className="role-change">
                <button onClick={handleToggleRole}>Switch {role === "user"? "Admin": "User"}</button>
                <button onClick={() => dispatch(toggleDarkMode())}>
                    {darkMode ? "Light Mode" : "Dark Mode"}
            </button>

            </div>
        </nav>
    </div>
)
}

export default Navbar
