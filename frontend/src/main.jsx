import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import './index.css'
import ListingPage from './components/listings/ListingPage'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Routes>
    <Route path='/listings' element={ <ListingPage />}/>
  </Routes>
  </BrowserRouter>
)
