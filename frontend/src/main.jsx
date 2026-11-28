import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import './index.css'
import ListingPage from './components/listings/ListingPage'
import NewListing from './components/listings/NewListing'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Routes>
    <Route path='/listings' element={ <ListingPage />}/>
    <Route path='/listings/new' element={ <NewListing />}/>
  </Routes>
  </BrowserRouter>
)
