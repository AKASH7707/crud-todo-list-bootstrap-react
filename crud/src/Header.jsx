import React from 'react'
import { Link } from 'react-router-dom'


const Header = () => {
  return (
    <header className='container-fluid bg-dark pt-3'>
        <nav className='nav nav-tabs bg-dark'>
            <Link id='linkId' className='nav-link active bg-warning-subtle' to={'/'}>Home</Link>
        </nav>
    </header>
  )
}

export default Header