import axios from 'axios';
import { Search } from 'lucide-react';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

const MovieSearch = () => {
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [debounceTerm, setDebounceTerm] = useState<string>('');
    const [results, setResults] = useState<any>([]);

    // Debounce effect wait for 500ms
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebounceTerm(searchTerm);
        }, 500);

        return () => clearTimeout(handler);
    }, [searchTerm]);

    useEffect(() => {
        if (!debounceTerm) {
            setResults([]);
            return;
        }

        fetchMovies();

    }, [debounceTerm]);

    const fetchMovies = async () => {
        try {
            const response = await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&query=${debounceTerm}&language=en-US&page=1`);
            console.log(response);
            setResults(response.data.results || []);
        } catch (error) {
            console.error('Error fetching movies:', error);
        }
    }

    const clearResults = () => {
        setResults([]);
        setDebounceTerm('');
        setSearchTerm('');
    }

    return (
        <div className='relative'>
            <div className="flex border-[1px] border-black/50 text-black/80 dark:border-white/30 dark:text-white/50 p-2 rounded-[40px] space-x-2">
                <Search />
                <input
                    type="text"
                    placeholder="Search for movie..."
                    className="bg-transparent outline-none w-[400px] max-sm:w-auto"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            {results.length > 0 && (
                <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 w-full max-h-[300px] overflow-y-auto bg-white dark:bg-[#222] shadow-lg rounded-lg p-2 z-50">
                    {results.map((movie: any) => (
                        <Link
                            key={movie.id}
                            href={`/movie/${movie.id}`}
                            onClick={clearResults}
                            className="flex gap-x-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                        >
                            <img src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}${movie.poster_path}`} className='h-[70px] object-cover' />
                            <div className='text-sm'>
                                <div>{movie.title || '--'}</div>
                                <div>{movie.release_date || '--'}</div>
                                <div>{(movie.vote_average || 0.0).toFixed(1)}</div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}

export default MovieSearch