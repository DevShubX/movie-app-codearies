'use client';
import axios from 'axios';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import SliderNavBar from '../_components/SliderNavBar';
import { ArrowBigLeftDashIcon, ArrowBigRightDashIcon, FilmIcon } from 'lucide-react';
import MoviePageSkeleton from '@/components/Skeleton/MoviePageSkeleton';
import { motion } from 'framer-motion';
import MovieCard from '@/components/Cards/MovieCard';

const PopularMoviePage = () => {
    const router = useRouter();
    const [sortBy, setSortBy] = useState(useSearchParams().get("sort_by") || "popularity.desc");
    const [page, setPage] = useState(Number(useSearchParams().get("page")) || 1);

    const [popularMovies, setPopularMovies] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [totalPages, setTotalPages] = useState<number | undefined>(undefined);

    useEffect(() => {
        getPopularMovies();
    }, [page, sortBy]);

    useEffect(() => {
        const params = new URLSearchParams();
        params.set("page", page.toString());
        params.set("sort_by", sortBy);
        router.replace(`/popular?${params.toString()}`);
    }, [page, sortBy, router]);

    const getPopularMovies = async () => {
        try {
            setIsLoading(true);
            const response = await axios.get(`https://api.themoviedb.org/3/discover/movie?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&page=${page}&sort_by=${sortBy}`);
            setPopularMovies(response.data.results || []);
            setTotalPages(response.data.total_pages);
            setIsLoading(false);
        } catch (err) {
            console.log("Error while fetching movies: ", err);
        }
    }

    return (
        <div className='p-6'>
            <SliderNavBar icon={FilmIcon} title='Popular Movies' />
            <div className="flex justify-end mb-4">
                <select
                    value={sortBy}
                    onChange={(e) => {
                        setSortBy(e.target.value);
                        setPage(1); // reset to page 1 when sort changes
                    }}
                    className="border border-gray-400 dark:border-gray-600 rounded px-3 py-2 bg-white dark:bg-black text-sm"
                >
                    <option value="popularity.desc">Popularity ↓</option>
                    <option value="popularity.asc">Popularity ↑</option>
                    <option value="vote_average.desc">Rating ↓</option>
                    <option value="vote_average.asc">Rating ↑</option>
                    <option value="release_date.desc">Release Date ↓</option>
                    <option value="release_date.asc">Release Date ↑</option>
                </select>
            </div>
            {isLoading && <MoviePageSkeleton />}
            {!isLoading && (
                <div className=" grid grid-cols-7 max-xl:grid-cols-6 max-lg:grid-cols-5 max-md:grid-cols-4 max-sm:grid-cols-2 max-[400px]:grid-cols-2 gap-5 mt-5">
                    {popularMovies.map((movie: any, index: number) => (
                        <motion.div
                            initial={{ opacity: 0, translateX: -50 }}
                            animate={{ opacity: 1, translateX: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            key={movie.id}
                        >
                            <MovieCard
                                key={movie.id}
                                id={movie.id}
                                posterImage={movie.poster_path}
                                title={movie.title || movie.original_title}
                                rating={movie.vote_average}
                                releaseYear={movie.release_date}
                            />
                        </motion.div>
                    ))}
                </div>
            )}
            <hr className="bg-gray-400 h-[2px] my-5" />
            <div className="flex justify-between items-center mt-3">
                <button
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    className="bg-red-600 text-white px-4 py-2 rounded-md flex gap-x-2">
                    <ArrowBigLeftDashIcon />
                    Prev
                </button>
                <div className="dark:bg-black bg-white px-4 py-2 rounded-md">
                    {page} OF {totalPages}
                </div>
                <button onClick={() => setPage((prev) => prev + 1)} className="bg-red-600 text-white px-4 py-2 rounded-md flex gap-x-2">
                    Next
                    <ArrowBigRightDashIcon />
                </button>
            </div>
        </div>
    )
}

export default PopularMoviePage