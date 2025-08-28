import NavBar from '@/components/Navigation/NavBar'
import React from 'react'

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className='w-full'>
            <div>
                <NavBar />
            </div>
            <main className='w-full h-full'>
                {children}
            </main>
        </div>
    )
}

export default HomeLayout