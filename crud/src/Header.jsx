import React from 'react'
import { Link } from 'react-router-dom'


const Header = () => {
  return (
    <header className='container-fluid bg-dark-subtle pt-3 mb-3'>
        <nav className='nav nav-tabs bg-dark-subtle'>
            <Link className='nav-link active' to={'/'}>Home</Link>
        </nav>
    </header>
  )
}

export default Header