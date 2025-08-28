'use client'
import axios from 'axios';
import { PersonStanding, Star } from 'lucide-react';
import React, { use, useEffect, useState } from 'react'
import SliderNavBar from '../../_components/SliderNavBar';

const MovieDetailPage = ({
    params
}: { params: Promise<{ movieId: string }> }) => {

    const { movieId } = use(params);
    const [movieDetail, setMovieDetail] = useState<any>({});
    const [castDetails, setCastDetails] = useState<any[]>([]);
    const [isLoading, setisLoading] = useState<boolean>(false);

    useEffect(() => {
        getMovieDetail();
    }, [movieId]);

    const getMovieDetail = async () => {
        try {
            setisLoading(true);
            const response = await axios.get(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`)
            setMovieDetail(response.data || {});
            getCastDetails();
            setisLoading(false);
        } catch (error) {
            console.error('Error fetching movies:', error);
        }
    }

    const getCastDetails = async () => {
        try {
            const response = await axios.get(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`)
            setCastDetails(response.data.cast || []);
            console.log(response);
        } catch (error) {
            console.error('Error fetching cast details:', error);
        }
    }

    return (
        <div>
            {!isLoading && (
                <div className='p-6'>
                    <img
                        src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}${movieDetail.backdrop_path}`}
                        className="w-full h-[500px] rounded-[40px] object-cover max-[900px]:h-[200px] max-[900px]:w-full drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                    />
                    <div className="flex mx-8 max-[900px]:flex-col max-sm:items-center">
                        <div className='relative -top-[80px] max-md:top-0 w-min'>
                            <img
                                src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}${movieDetail.poster_path}`}
                                alt=""
                                className="w-[300px] max-w-[300px] rounded-xl object-cover 
                                drop-shadow-lg border border-gray-600 max-[900px]:static"
                            />
                            <div className='flex items-center justify-center gap-x-2 max-sm:gap-x-1 rounded-lg text-red-500 dark:text-white text-md max-sm:text-sm absolute top-4 right-0 mr-3 p-2 max-sm:p-1 bg-black border border-gray-600'>
                                <Star
                                    className='dark:text-yellow-600 text-red-500 max-sm:mb-1 h-5'
                                />
                                <div className='text-[15px]'>
                                    {(movieDetail.vote_average || 0.0).toFixed(1)}
                                </div>
                            </div>
                        </div>
                        <div className='md:ml-5 flex flex-col gap-y-5 md:mt-5'>
                            <h1 className="text-3xl font-bold">{movieDetail.title}</h1>

                            <div className="text-base flex items-center gap-x-2">
                                <span className="font-bold text-base">Genres: </span>
                                <span className='flex gap-x-2'>
                                    {movieDetail?.genres?.map((item: any, index: any) => (
                                        <div key={item.id} className='border border-gray-500 rounded-sm p-2'>
                                            {item.name}
                                        </div>
                                    ))}
                                </span>
                            </div>

                            <div className="text-base">
                                <span className="font-bold text-base">Release Date: </span>
                                {movieDetail.release_date || '--'}
                            </div>

                            <div className="text-base">
                                <span className="font-bold text-base">Overview: </span>
                                <div className="mt-2">{movieDetail.overview || "--"}</div>
                            </div>

                            <div className="text-base">
                                <span className="font-bold text-base">Duration: </span>
                                {movieDetail.runtime || 0} Minutes
                            </div>

                            <div className="text-base">
                                <span className="font-bold text-base">Rating: </span>
                                {(movieDetail.vote_average || 0.0).toFixed(1)}
                            </div>

                        </div>
                    </div>
                    <div>
                        <SliderNavBar icon={PersonStanding} title='Cast'/>
                        <div className='flex gap-x-8 overflow-x-scroll scroll-smooth'>
                            {castDetails.map((cast: any) => (
                                <div key={cast.cast_id} className='max-w-[130px] border dark:border-white/50 border-black/50 rounded-lg flex-shrink-0'>
                                    <img src={`${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}${cast.profile_path}`} alt="No Image" className='h-[180px] w-[150px] rounded-tl-lg rounded-tr-lg'/>
                                    <div className='px-2'>
                                        <div className='font-bold mt-2 text-[15px]'>
                                            {cast.name || '--'}
                                        </div>
                                        <div className='text-[14px]'>
                                            {cast.character || '--'}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default MovieDetailPage