import React,{useState,useEffect}from "react";
import { useParams,useNavigate} from "react-router-dom";
import axios from "axios";
function Edituj()
{
    const {id}=useParams()
    const [ocena,setOcena]=useState()
    const [duzina,setDuzina]=useState()
    const [naziv,setNaziv]=useState()
    const [reziser,setReziser]=useState()
    const [triDe,settriDe]=useState(false)
 
    const navigate=useNavigate()

    useEffect(()=>{
        axios.get('http://localhost:3001/update/'+id)
        .then(result=>{console.log(result)
            setNaziv(result.data.naziv)
            setReziser(result.data.setReziser)
            settriDe(result.data.settriDe)
        })
        .catch(err=>console.log(err))
    },[])

    const Update=(e)=>{
        e.preventDefault()
        axios.put("http://localhost:3001/update/"+id,{naziv,reziser,triDe})
        .then(result=>{
            console.log(result)
        }
        )
        .catch(err=>console.log(err))
    }

    return (
             <div className="d-flex vh-100 bg-primary justify-content-center align-items-start">
            <div className="w-50 bg-white rounded p-3">
            <form onSubmit={Update}>
                    <h2>
                        Update Film
                    </h2>
                    <div className="mb-2">
                        <label htmlFor="">Naziv</label>
                        <input type="text" placeholder="Unesite naziv" className="form-control"
                        value={naziv}>
                        </input>
                    </div>
                    <div className="mb-2">
                        <label htmlFor="">Ocena</label>
                        <input type="number" placeholder="Unesite Ocenu" className="form-control"
                        value={ocena}>
                        </input>
                    </div>
                    <div className="mb-2">
                        <label htmlFor="">Reziser
                        </label>
                        <input type="text" placeholder="Unesite rezisera" className="form-control"
                        value={reziser}>
                        </input>
                    </div>
                    <div className="mb-2">
                        <label htmlFor="">Duzina
                        </label>
                        <input type="text" placeholder="Unesite rezisera" className="form-control"
                        value={duzina}>
                        </input>
                    </div>
                    <div>
                        <label htmlFor="">TriDe </label><br/>
                        <input type="checkbox" placeholder="Unesite naziv"
                         value={triDe}>
                        </input>
                    </div>
                        
                        <button className="btn btn-success mb-2">Update</button>
                </form>
            </div>
        </div>
       
    )
}
export default Edituj