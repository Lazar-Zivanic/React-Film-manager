import React, { useEffect, useState } from "react";
import Checkbox from "./Check";
import { Link } from "react-router-dom";
import axios from "axios";
function Prikaz()
{
    const[Prikazi,setPrikazi]=useState([
    {
        naziv:'Harry Poter',
        ocena: 4.5,
        reziser:'Džej-Kej Rouling',
        duzina:'2h',
        triDe:false,
    },
    { 
        naziv:'Doctor Sleep',
        ocena: 5.3,
        reziser:'Majk Flanagan',
        duzina: '2h:30min',
        triDe:false,
    },
    {
        naziv:'Jack Reacher',
        ocena: 4.2,
        reziser:'Christopher McQuarrie',
        duzina: '2h',
        triDe:false
    },
    {
        naziv:'Toy Story',
        ocena: 3.1,
        reziser:'Lee Unkrich',
        duzina: '1h:30min',
        triDe:false
    },
    {
        naziv:'The Lord Of The Rings',
        ocena: 6.6,
        reziser:'Peter Jackson',
        duzina: '3h',
        triDe:false
    }
])
    useEffect(()=>{
        axios.get('http://localhost:3001/')
        .then(result=>setPrikazi(result.data))
        .catch(err=>console.log(err))
    },[])

    return (
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-start">
            <div className="w-60 bg-white rounded p-3">
                <Link to='/create' className="btn btn-success">Add +</Link>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Naziv</th>
                            <th>Ocena</th>
                            <th>Reziser</th>
                            <th>Duzina</th>
                            <th>triDe</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            Prikazi.map((film)=>{
                                return(<tr>
                                    <td>{film.naziv}</td>
                                    <td>{film.ocena}</td>
                                    <td>{film.reziser}</td>
                                    <td>{film.duzina}</td>
                                    <td><Checkbox>{film.triDe}</Checkbox></td>
                                    <td>
                                        <Link to={`/update/${film._id}`}>
                                        <button className="btn btn-success">Edit</button></Link>
                                        <button className="btn btn-danger">Delete</button>
                                    </td> 
                                </tr>)
                                
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default Prikaz