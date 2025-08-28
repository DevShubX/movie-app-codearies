import React, { Suspense } from 'react'
import PopularMoviePage from './PopularMoviePage'

const PopularPage = () => {
  return (
    <Suspense>
        <PopularMoviePage/>
    </Suspense>
  )
}

export default PopularPage