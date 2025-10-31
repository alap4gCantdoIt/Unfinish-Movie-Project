import MovieCard from "../components/MovieCard"
import { useState } from "react";


function Home () {

    const [searhQuery, setSearchQuery] = useState("");

    const movies = [
        {id: 1, title: "The notebook", release_date: "1998"},
        {id: 2, title: "The Meg", release_date: "2023"},
        {id: 3, title: "John Wick", release_date: "2020"},
    ];

    const handleSearch = (e) => {
        e.preventDefault()
        alert (searhQuery)
    }

   return (
    <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input type="text" 
            placeholder="Search for movies..." 
            className="search-input"
            value={searhQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-button">Search</button>
        </form>

        <div className="movies-grid">
            {movies.map(
                (movie) =>
                    (
                    <MovieCard movie={movie} key={movie.id}/>
                     )
            )}
        </div>
    </div>
   );
}

export default Home