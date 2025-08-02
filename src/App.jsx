import { useState } from 'react';
import './App.css';
import Header from '../forntend/header';
import Footer from '../forntend/footer';
import Login from '../forntend/login';
import Hero from '../forntend/hero';
import Registration from '../forntend/registration';
import { Routes, Route, Navigate } from 'react-router-dom';
import BlogCard from '../forntend/BlogCard';
import Home from '../forntend/Home';
import CreatePost from '../forntend/CreatePost'

function App() {
  const [isUserAuthenticated, setIsUserAuthenticated] = useState(false);


  return (
    <>
      <Header />

      <Routes>
        <Route path="/login" element={<Login setIsUserAuthenticated={setIsUserAuthenticated} />} />
           <Route path="/" element={<Home />} />

          <Route path="/" element={isUserAuthenticated ? <Home /> : <Login setIsUserAuthenticated={setIsUserAuthenticated} />} />

        <Route path='/register' element={<Registration />} />
        <Route path='/home' element={<Home />} />
        <Route path="/create" element={<CreatePost />} />

      </Routes>

      <br />
      <Footer />
    </>
  );
}

export default App;
