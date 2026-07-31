import React, { useState } from 'react'
import { Button, Form } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink, useNavigate } from 'react-router-dom';
import { IoIosSearch } from "react-icons/io";
// import { Home } from '../Components/Home';
// import { Search } from '../Components/Search';

export const Header = () => {
    
  const Navigate=useNavigate()
 
  const [searchdata,setSearchdata]=useState({search:""})
  const [error,setError] = useState("")
  
  const handleLogout=()=>{
    localStorage.removeItem("isLogin")
    Navigate("/login")
  }

  const handleSearch=(e)=>{
    e.preventDefault()
    Navigate("/search",{state:{moviedata:searchdata}})
    setSearchdata({search:""})
    }  

  const handleSearchData=(e)=>{
    const {name,value} = e.target
    setSearchdata((prev)=>({...prev,[name]:value}))
  }

  return (
    <>
    <Navbar expand="lg" bg='dark' variant='dark' className='rounded'>
      <Container>
        <Navbar.Brand as={NavLink} to="/">TMDB Movies</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/">All Movies</Nav.Link>
            <Nav.Link as={NavLink} to="popular_movies">Popular</Nav.Link>
            <Nav.Link as={NavLink} to="top_rated">Top Rated</Nav.Link>
            <Nav.Link as={NavLink} to="upcoming">Upcoming</Nav.Link>
          </Nav>
         
          <form onSubmit={handleSearch} className='d-flex align-items-center gap-2'>
            <Form.Group className='d-flex align-items-center'>
              <Form.Control size='sm' className='m-1' type='text' name='search' placeholder='Search here...'
                value={searchdata.search} onChange={handleSearchData}/>  
            </Form.Group>  
            <Button type='submit' variant='primary' className='m-auto text-center' size='sm'>Search</Button> 
          </form>  
          
          <Button className='btn btn-primary m-2' onClick={handleLogout} size='sm'>Logout</Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}