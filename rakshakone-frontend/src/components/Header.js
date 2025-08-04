import React from 'react';

function Header() {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-800">RakshakOne</h1>
      <nav className="space-x-4">
        <a href="/#" className="text-blue-600 hover:underline">Home</a>
        <a href="/#about" className="text-blue-600 hover:underline">About</a>
        <a href="/#contact" className="text-blue-600 hover:underline">Contact</a>
      </nav>
    </header>
  );
}

export default Header;