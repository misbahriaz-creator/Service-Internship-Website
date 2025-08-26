import React from 'react'
import Navbar from '../Navbar/Navbar'
import Herosection from '../Herosection/Herosection'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Cards from '../Cards/Cards';
import Book from '../Book/Book';
export default function Home() {
  return (
    <div>

        <Navbar/>
        <Herosection/>
        <Cards/>
        <Book/>
    </div>
  )
}
