import React from 'react';
import { Link, NavLink } from 'react-router';

const NavBar = () => {
  const links = (
    <>
      <li>
        <NavLink 
          to="/projects" 
          className={({ isActive }) => isActive ? 'text-accent' : ''}
        >
          Projects
        </NavLink>
      </li>
      <li>
        <NavLink 
          to="/market-pulse" 
          className={({ isActive }) => isActive ? 'text-accent' : ''}
        >
          Market Pulse
        </NavLink>
      </li>
      <li>
        <NavLink 
          to="/blog" 
          className={({ isActive }) => isActive ? 'text-accent' : ''}
        >
          Blog
        </NavLink>
      </li>
      <li>
        <NavLink 
          to="/media" 
          className={({ isActive }) => isActive ? 'text-accent' : ''}
        >
          Media
        </NavLink>
      </li>
      <li>
        <NavLink 
          to="/citizenship" 
          className={({ isActive }) => isActive ? 'text-accent' : ''}
        >
          Citizenship
        </NavLink>
      </li>
      <li>
        <NavLink 
          to="/services" 
          className={({ isActive }) => isActive ? 'text-accent' : ''}
        >
          Services
        </NavLink>
      </li>
      <li>
        <NavLink 
          to="/about" 
          className={({ isActive }) => isActive ? 'text-accent' : ''}
        >
          About
        </NavLink>
      </li>
      <li>
        <NavLink 
          to="/contact" 
          className={({ isActive }) => isActive ? 'text-accent' : ''}
        >
          Contact
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex="-1" className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            {links}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl font-bold text-primary">
          PQT
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links}
        </ul>
      </div>

      <div className="navbar-end gap-2">
        <Link className="btn btn-ghost text-primary" to="/login">
          Log in
        </Link>
        <Link className="btn btn-accent text-primary font-bold" to="/rider">
          Book a call
        </Link>
      </div>
    </div>
  );
};

export default NavBar;