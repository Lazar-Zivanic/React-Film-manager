import React, { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom";
function Kreiraj()
{
    const [naziv,setNaziv]=useState()
    const [ocane,setOcena]=useState()
    const [reziser,setReziser]=useState()
    const [duzina,setDuzina]=useState()
    const [triDe,settriDe]=useState(false)
    const navigate=useNavigate()


    const Submit=(e)=>{
        e.preventDefault()
        axios.post("http://localhost:3001/create",{naziv,reziser,triDe})
        .then(result=>{
            console.log(result)
        }
        )
        .catch(err=>console.log(err))

    }


    return (
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-start">
            <div className="w-50 bg-white rounded p-3">
                <form onSubmit={Submit}>
                    <h2>
                        Add Film
                    </h2>
                    <div className="mb-2">
                        <label htmlFor="">Naziv</label>
                        <input type="text" placeholder="Unesite naziv" className="form-control"
                        onChange={(e)=>setNaziv(e.target.value)}>
                        </input>
                    </div>
                    <div className="mb-2">
                        <label htmlFor="">Ocena
                        </label>
                        <input type="number" placeholder="Unesite rezisera" className="form-control"
                         onChange={(e)=>setOcena(e.target.value)}>
                        </input>
                    </div>
                    <div className="mb-2">
                        <label htmlFor="">Reziser
                        </label>
                        <input type="text" placeholder="Unesite rezisera" className="form-control"
                         onChange={(e)=>setReziser(e.target.value)}>
                        </input>
                    </div>
                    <div className="mb-2">
                        <label htmlFor="">Duzina
                        </label>
                        <input type="text" placeholder="Unesite rezisera" className="form-control"
                        onChange={(e)=>setDuzina(e.target.value)}>
                        </input>
                    </div>

                    <div>
                        <label htmlFor="">TriDe </label><br/>
                        <input type="checkbox" placeholder="Unesite naziv"
                         onChange={(e)=>settriDe(e.target.value)}>
                        </input>
                    </div>
                        <button className="btn btn-success mb-2">Sacuvaj</button>
            
                        
                </form>
            </div>
        </div>
    )
}
export default Kreiraj