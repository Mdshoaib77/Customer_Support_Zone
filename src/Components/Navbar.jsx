import React from 'react'

export default function Navbar(){
  return (
    <nav className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-bold text-primary">CS —</div>
            <div className="text-sm text-gray-600">Ticket System</div>
          </div>

          <div className="flex items-center gap-4">
            <ul className="hidden md:flex gap-6 text-sm text-gray-600">
              <li>Home</li>
              <li>FAQ</li>
              <li>Changelog</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
            <button className="btn btn-sm btn-primary">+ New Ticket</button>
          </div>
        </div>
      </div>
    </nav>
  )
}
