'use client'
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import SliderNavBar from './SliderNavBar';
import { FilmIcon } from "lucide-react";
import MovieSliderSkeleton from '@/components/Skeleton/MovieSliderSkeleton';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import MovieCard from '@/components/Cards/MovieCard';

const PopularMoviesSlider = () => {
    const [popularMovies, setPopularMovies] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        getPopularMovies();
    }, []);

    const getPopularMovies = async () => {
        try {
            setIsLoading(true);
            const response = await axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&page=1`);
            setPopularMovies(response.data.results || []);
            setIsLoading(false);
        } catch (err) {
            console.log("Error fetching movies: ", err);
        }
    }

    return (
        <div className='p-6'>
            <SliderNavBar icon={FilmIcon} title="Popular Movies" href="/popular" />
            {isLoading && (
                <MovieSliderSkeleton />
            )}
            {!isLoading && (
                <Swiper
                    className="MySwiper"
                    breakpoints={{
                        // when window width is >= 320px
                        320: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        // when window width is >= 480px
                        480: {
                            slidesPerView: 3,
                            spaceBetween: 30,
                        },
                        // when window width is >= 640px
                        640: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        },
                        900: {
                            slidesPerView: 4,
                            spaceBetween: 30,
                        },
                        1500: {
                            slidesPerView: 6,
                            spaceBetween: 45,
                        },
                    }}
                >
                    {popularMovies?.map((movie: any) => (
                        <SwiperSlide key={movie.id}>
                            <MovieCard
                                key={movie.id}
                                id={movie.id}
                                posterImage={movie.poster_path}
                                title={movie.title || movie.original_title}
                                rating={movie.vote_average}
                                releaseYear={movie.release_date}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
        </div>
    )
}

export default PopularMoviesSlider