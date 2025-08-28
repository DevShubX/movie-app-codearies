'use client'
import Skeleton from '@/components/Skeleton/Skeleton';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Autoplay, Navigation, Pagination, Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from 'next/image';
import { Calendar, CirclePlayIcon, MonitorPlayIcon, Smile } from 'lucide-react';
import Link from 'next/link';

const MovieCarousel = () => {
    const [movies, setMovies] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        getMovies();
    }, []);

    const getMovies = async () => {
        try {
            setIsLoading(true);
            const response = await axios.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`);
            setMovies(response.data.results || []);
            setIsLoading(false);
        } catch (err) {
            console.log("Error fetching movies: ", err);
        }
    }

    return (
        <div className='p-6'>
            {isLoading && (
                <Skeleton className='w-full h-[400px] rounded-lg animate-pulse' />
            )}
            {!isLoading && (
                <Swiper
                    className="mySwiper"
                    modules={[Autoplay, Navigation, Pagination, Scrollbar]}
                    slidesPerView={1}
                    spaceBetween={50}
                    pagination={{ dynamicBullets: true, dynamicMainBullets: 4 }}
                    loop={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                >
                    {movies?.map((movie: any) => (
                        <SwiperSlide key={movie.id}>
                            <div>
                                <Image
                                    src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}${movie.backdrop_path}`}
                                    alt="slider"
                                    width={2500}
                                    height={2500}
                                    className="w-full h-[400px] object-cover rounded-xl"
                                />
                                <div className="rounded-xl absolute top-0 left-0 w-full h-full p-6 bg-[linear-gradient(270deg,rgba(27,26,39,0)_0%,rgba(38,36,65,0.6)_0%,rgba(0,0,0,0.7)_100%)] ">
                                    <div className="text-red-600 text-4xl max-sm:text-2xl">
                                        {movie.title || movie.original_title || "--"}
                                    </div>
                                    <div className="flex text-white my-5 gap-x-3">
                                        <MonitorPlayIcon />
                                        {(movie.media_type || "--").toUpperCase()}
                                    </div>
                                    <div className="flex text-white my-5 gap-x-3">
                                        <Calendar />
                                        {movie.release_date || "--"}
                                    </div>
                                    <div className="flex text-white my-5 gap-x-3">
                                        <Smile />
                                        {(movie.vote_average || 0.0).toFixed(1)}
                                    </div>
                                    <div
                                        className="text-[17px] max-w-[50%] max-h-[150px] overflow-y-scroll text-white max-sm:max-w-full max-sm:max-h-[100px]">
                                        {movie.overview || "--"}
                                    </div>
                                </div>
                            </div>
                            <Link
                                href={`/movie/${movie.id}}`}
                                className="absolute bottom-[15px] left-[20px] w-fit flex gap-x-2 bg-red-600 text-white px-2 py-4 rounded-md"
                            >
                                <CirclePlayIcon />
                                <div>Watch Now</div>
                            </Link>
                            <div className="drop-shadow-[0_0_10px_rgba(0,0,0,0.5)] absolute top-0 right-0 transform -translate-x-1/2 translate-y-[15%] max-lg:hidden">
                                <img
                                    src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}${movie.poster_path}`}
                                    alt="poster"
                                    className="w-auto h-[300px] rounded-md"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
        </div>
    )
}

export default MovieCarousel