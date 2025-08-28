# Movie Explorer (MovieMax) 🎬

A simple movie exploration app built with **Next.js 15** that fetches
data from **TMDb API**.\
You can browse popular movies, view details, and explore cast
information.\
The app also supports **pagination, sorting, and filtering**.

------------------------------------------------------------------------

## 🚀 Features

-   Browse popular movies from TMDb API.
-   View detailed information about each movie.
-   Explore cast members of a movie.
-   Pagination support to navigate through movie pages.
-   Sorting and filtering (by rating, release date, popularity, etc.).
-   Responsive UI with clean design.

------------------------------------------------------------------------

## 🛠️ Setup Instructions

### 1. Clone the Repository

``` bash
git clone https://github.com/DevShubX/movie-app-codearies.git
cd movie-app-codearies
```

### 2. Install Dependencies

``` bash
npm install
```

### 3. Setup Environment Variables

Create a `.env` file in the root directory and add your **TMDb API
Key**:

    NEXT_PUBLIC_TMDB_API_KEY=your_api_key_here
    NEXT_PUBLIC_TMDB_IMAGE_URL=https://image.tmdb.org/t/p/original

### 4. Run the Development Server

``` bash
npm run dev
```

Now open <http://localhost:3000> to view the app.

------------------------------------------------------------------------

## ⚡ Challenges Faced & Solutions

1.  **Sorting & Pagination State Reset**
    -   Issue: Sorting reset on page refresh.
    -   Solution: Used **URL query parameters** (`page` & `sort_by`) to
        persist state.
2.  **Fetching Cast Data**
    -   Issue: Cast was not included in default API response.
    -   Solution: Made a separate request to `/movie/{movie_id}/credits`
        endpoint.
3.  **Pagination Not Navigating Properly**
    -   Issue: Pagination did not change pages correctly.
    -   Solution: Synced pagination with query params and updated API
        calls.

------------------------------------------------------------------------

## 🌐 API Reference

This project uses **TMDb API**.\
Docs: <https://developer.themoviedb.org>