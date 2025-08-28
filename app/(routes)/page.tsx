'use client'
import MovieCarousel from "./_components/MovieCarousel";
import PopularMoviesSlider from "./_components/PopularMoviesSlider";

export default function Home() {
  return (
    <div>
      <MovieCarousel/>
      <PopularMoviesSlider/>
    </div>
  );
}
