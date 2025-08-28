'use client';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes'
import React from 'react'

const ThemeToggle = () => {
    const { setTheme, theme } = useTheme();

    const onThemeToggle = () => {
        if (theme === 'light') {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    }

    return (
        <div onClick={onThemeToggle} className='cursor-pointer'>
            <Sun className='h-6 w-6 transition-all hidden dark:block' />
            <Moon className='h-6 w-6 transition-all dark:hidden' />
        </div>
    )
}

export default ThemeToggle