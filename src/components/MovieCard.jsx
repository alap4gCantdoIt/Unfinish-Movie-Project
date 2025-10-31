

function MovieCard ({movie}) {

    function onFavoriteClink () {
        alert("clicked")
    }   

    return <div className="movie-card">
        <div className="movie-poster">
            <img src={movie.url} alt={movie.title}/>
            <div>
                <button className="favorite-btn" onClick={onFavoriteClink}>
                    ♡
                </button>
            </div>
        </div>
        <div className="movie-into">
            <h3>{movie.title}</h3>
            <p>{movie.release_date}</p>
        </div>
    </div>
}

export default MovieCard