import React,{useState,useEffect} from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getMovieDetail, getMovieVideo } from '../Api/movie'
import { IoMdCloudyNight } from 'react-icons/io'
import { WatchMovie } from './WatchMovie'

export const MovieDetail = () => {
  const {id} = useParams()
  const [movie,setMovie]=useState([])
  const [genres,setGenres]=useState([])
  const navigate = useNavigate()

  const getdata=async()=>{
    try{
      const res = await getMovieDetail(id)
      setMovie(res.data)
      setGenres(res.data.genres)
      console.log(res.data)
    }catch(error){
      console.log(error)
    }
  }

  useEffect(()=>{
    getdata()
  },[])
  
  const handleWatchNow=async()=>{
    try{
      const video = await getMovieVideo(id)

    }catch(error){
      console.log(error)
    }
  }
  
  return (
    <>
      <div class="row g-4 mt-3">
        <div class="col-md-3">
          <img class="img-fluid rounded shadow" src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt="..." />
        </div>
        <div class="col-md-9">
          <h2>{ movie.title }</h2>
          <p class="text-muted">Release: { movie.release_date }</p>
          <p>⭐ { movie.vote_average }</p>
          <p>{ movie.overview }</p>
          <div className=' d-flex gap-2'>
            <strong>Genres: </strong>
            { genres.map((curele)=>(<p> {curele.name},</p> ))}
          </div>

          <div class="mt-3">
            <button class="btn btn-success me-2" type='button' onClick={()=>navigate(`/watchmovie/${id}`)} > ▶ Play Trailer </button>
          </div>
        </div>
      </div> 
    </>
  )
}
