import React, { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'

export const ShowMovie = ({movie}) => {
  
// console.log(movie)
  return (

    <div className='row g-3 mt-2 mb-3 border border-0'>
      {
        movie.map((curele)=>(
          <div className='col-sm-6 col-md-4 col-lg-2 border border-0 mt-3 mb-3' key={curele.id}>
            <div className='card h-100 border border-0'>
              <Link to={`/movie/${curele.id}`}>
                <img className='rounded card-img-top' alt='...' src={`https://image.tmdb.org/t/p/w500${curele.poster_path}`}/>
              </Link>
              <div className=' small'>{curele.title}</div> 
              <div className=' small'>⭐{curele.vote_average}</div> 
            </div> 
          </div>
        ))
      }
    </div>  
  )
}
