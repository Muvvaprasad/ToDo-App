import axios from "axios"
import { useFormik } from "formik"
import { useEffect, useState } from "react"
import { useCookies } from "react-cookie"
import { useNavigate, useParams } from "react-router-dom"
import { useLocation } from "react-router-dom"
export function TodoEdit() {
    const navigate=useNavigate()
    const params=useParams();
    const[cookie,setCookie,removeCookie]=useCookies(['user_name','User_email'])
    const[appointment,setAppointment]=useState({id:null, title:null, description:null, date:Date, user_name:null});
    const formik = useFormik({
        
        initialValues: {
            title: appointment.title,
            description: appointment.description,
            date: appointment.date,
            username: cookie['user_name']
        },
        onSubmit: ((result) => {
            axios.put(`http://localhost:3000/appointments/${params.id}`,result)
            .then(()=>{
             console.log('Your wish updated')
             navigate('/dashboard')
            })
     
        }),
        enableReinitialize:true
        
    })
    function LoadAppointment()
    {
        axios.get(`http://localhost:3000/appointments/${params.id}`)
        .then((res)=>{
            setAppointment(res.data)
        })
    }
    useEffect(()=>{
        LoadAppointment();
    },[params.id])
    return (
        <div className="container-fluid">
             <form onSubmit={formik.handleSubmit} className="w-75 border border-secondary rounded p-4">
                <h2 className="text-center">Edit Your Wish</h2><hr className="text-primary bg-body-tertiary"></hr>
               <dl>
                  <dt>Title</dt>
                  <dd><input type="text" name="title" value={formik.values.title} onChange={formik.handleChange} className="form-control" /></dd>
                  <dt>Description</dt>
                  <dd><textarea cols={20} rows={5} type="text" name="description" value={formik.values.description} onChange={formik.handleChange} className="form-control" /></dd>
                  <dt>Date</dt>
                  <dd><input type="date" name="date" value={formik.values.date} onChange={formik.handleChange} className="form-control" /></dd>
               </dl>
               <button type="submit"  className="btn btn-success form-control">save</button>
           </form>  

            
        </div>
    )
}



