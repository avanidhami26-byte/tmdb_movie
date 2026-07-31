import axios from 'axios'


const api=axios.create({
    baseURL:"https://api.themoviedb.org/3",
    params:{
        api_key:"614086dc65a75484816a3692032aaadd"
    }

})

export const getmoviedata=()=>{
    return api.get("/discover/movie")        
}

export const getpopularmovie=()=>{
    return api.get("/movie/popular")
}

export const getTopRated=()=>{
    return api.get("/movie/top_rated")
}

export const getUpcoming=()=>{
    return api.get("/movie/upcoming")
}

export const getNowPlaying=()=>{
    return api.get("/movie/now_playing")
}

export const getSearchData=(search)=>{
    return api.get("/search/movie",{params:{query:search}})
}

export const getMovieDetail=(id)=>{
    return api.get(`/movie/${id}`)
}

export const getMovieVideo=(id)=>{
    return api.get(`/movie/${id}/videos`)
}