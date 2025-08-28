'use client';
import Link from 'next/link';
import React from 'react'
import ThemeToggle from '../Theme/ThemeToggle';
import MovieSearch from '../Search/MovieSearch';

const NavBar = () => {

  return (
    <nav className='bg-white dark:bg-[#333333] flex items-center w-full h-full justify-between p-3'>
      <Link href={"/"} className='md:text-2xl '>
        MovieMax
      </Link>

      <div className='flex flex-row items-center gap-5'>
        <MovieSearch />
        <ThemeToggle />
      </div>
    </nav>
  )
}

export default NavBar