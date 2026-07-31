import {React, useEffect, useState} from 'react'
import { ShowMovie } from './showMovie'
import { getpopularmovie } from '../Api/movie'

export const PopularMovies = () => {
  
  const [movie,setMovie] = useState([])

  const getdata=async()=>{

    try{
      const res=await getpopularmovie()
      setMovie(res.data.results)
    }catch(error){
      console.log(error)
    }
  }

  useEffect(()=>{
    getdata()
  },[])
  
  return (
    <ShowMovie movie={movie} />
  )
}
