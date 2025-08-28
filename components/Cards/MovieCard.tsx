import React from 'react';
import Link from 'next/link';
import { Star } from 'lucide-react';

interface MovieCardProps {
    id: string;
    posterImage: string;
    title: string;
    releaseYear: string;
    rating: number;
}

const MovieCard = ({ id, posterImage, title, releaseYear, rating }: MovieCardProps) => {

    const formDate = (dateString: string) => {
        if (!dateString) return "--";
        const date = new Date(dateString);

        return new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric"
        }).format(date);
    }

    return (
        <Link key={id} href={`/movie/${id}`} className='flex-shrink-0 relative w-[265px] h-[330px] max-md:w-[180px] max-md:h-[235px] max-sm:w-[170px] max-sm:h-[235px]'>
            <img
                src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}${posterImage}`}
                alt="img"
                className='w-[265px] h-[330px] max-md:w-[180px] max-md:h-[235px] max-sm:w-[170px] max-sm:h-[235px] object-cover rounded-[10px] max-md:rounded-[12px]'
            />
            <div className='absolute bottom-0 w-full pb-3 pt-3 overflow-hidden backdrop-blur-3xl rounded-bl-[10px] rounded-br-[10px]'>
                <div className=' pl-6 mb-2 left-0 truncate text-xl text-red-500 dark:text-white max-sm:pl-2 max-sm:text-[18px]'>
                    {title || '--'}
                </div>
                <div className=' pl-6 mb-2 left-0 truncate text-xl text-red-500 dark:text-white max-sm:pl-2 max-sm:text-[18px]'>
                    {formDate(releaseYear)}
                </div>
            </div>
            <div className='flex items-center justify-center gap-x-2 max-sm:gap-x-1 rounded-lg text-red-500 dark:text-white text-md max-sm:text-sm absolute top-4 right-0 mr-3 p-2 max-sm:p-1 bg-black border border-gray-600'>
                <Star
                    className='dark:text-yellow-600 text-red-500 max-sm:mb-1 h-5'
                />
                <div className='text-[15px]'>
                    {(rating || 0).toFixed(1)}
                </div>
            </div>
        </Link>
    )
}

export default MovieCard