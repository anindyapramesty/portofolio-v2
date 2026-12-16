import { StrictMode } from 'react'  //membantu mendeteksi masalah tertentu saat development
import { createRoot } from 'react-dom/client' //membuat root react untuk menamoilkan aplikasi
import { BrowserRouter } from 'react-router-dom' //mengaktifkan sistem routing 
import App from './App.jsx' //mengambil komponen utama website
import './index.css' //memuat css global

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)