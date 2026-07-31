import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { getSearchData } from '../Api/movie'
import { ShowMovie } from './showMovie'

export const Search = () => {

  const location = useLocation()
  const filtr=location.state?.moviedata || ""
  const [movie,setMovie] = useState([])

  const getdata=async()=>{
    try{
    const res = await getSearchData(filtr.search)
    // console.log(res.data.results)
    setMovie(res.data.results)
    console.log(res.data.results)
    }catch(error){
      console.log(error)
    }
  }

  useEffect(()=>{
    getdata()
  },[])

  return (
    <ShowMovie movie={movie}/>
  )
}
