import logo from './logo.svg';
import './App.css';
import {BrowserRoutes,Routes,Route, BrowserRouter} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import React from 'react';
import Kreiraj from './CreateFilm';
import Edituj from './UpdateFilm';
import Prikaz from './Prikaz';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Prikaz></Prikaz>} ></Route>
        <Route path="/create" element={<Kreiraj></Kreiraj>}></Route>
        <Route path="/update/:id" element={<Edituj></Edituj>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
