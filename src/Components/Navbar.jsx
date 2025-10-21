import React from 'react'
import { Link } from 'react-router'

export default function Navbar() {
  return (
    <div style={{ padding: '10px', backgroundColor: '#eee' }}>
      <Link to="/">Home</Link> <br></br>
      <Link to="/List">List</Link>
    </div>
  )
}
