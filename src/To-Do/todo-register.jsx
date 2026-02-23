import { TextField, Button } from "@mui/material"
import { Link, useNavigate } from "react-router-dom"
import { Formik, useFormik } from "formik"
import * as yup from "yup";
import axios from "axios"
import { useCallback, useState } from "react";

export function TodoRegister() 
{
    const isReg=location.pathname==="/register";
    const navigate=useNavigate();
    const[msg,setMsg]=useState('')
    const[color,setColor]=useState(' ')
    const formik = useFormik({
        initialValues: {
            UserName: "",
            Password: "",
            Email: "",
            Mobile: ""
        },
        validationSchema:yup.object({
          //UserName:yup.string().min(5,"Too short").max(20,"Too long"),
          Password:yup.string().min(6, "Password must be at least 6 characters"),
          Email:yup.string().matches(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/, "Enter a valid email address"),
          Mobile:yup.string().matches(/\+91\d{10}/,"+91 follows 10 digits")
        }),
        onSubmit: (user) => {
            axios.post(`http://localhost:3000/users`,user)
            .then((res)=>{
                console.log("Registered")

            })
            .catch((err)=>console.log(err))
            alert('User registered succesfully')
            navigate('/login');
        }
        
    })
    const handleKeyUp=useCallback((e)=>{
        axios.get(`http://localhost:3000/users`)
        .then((res)=>{
            var user=res.data.find(name=>name.UserName===e.target.value)
            if(user)
            {
                setMsg('This name already used')
                setColor('text-danger')
            }
            else
            {
                setMsg('This name available')
                setColor('text-success')
            }
        })
    },[])

    return (
        <div className={`container-fluid d-flex justify-content-center ${isReg?"mt-4":"mt-0"}`}>
            <div className={`${isReg?"w-50 shadow shadow-lg":"w-100"} p-4 rounded bg-body-tertiary`}>
                <h2 className="text-center">Register</h2>
                <form onSubmit={formik.handleSubmit}>
                    <TextField type="text" onKeyUp={handleKeyUp} required name="UserName" onChange={formik.handleChange} label="UserName" className="form-control mb-1" ></TextField>
                    <div className={color}>{msg}</div>
                    <TextField type="password" required name="Password" onChange={formik.handleChange} label="Password" className="form-control mb-1 " ></TextField>
                    <div className="text-danger mb-1">{formik.errors.Password}</div>
                    <TextField type="email" required name="Email" onChange={formik.handleChange} label="Email" className="form-control mb-1" ></TextField>
                    <div className="text-danger mb-1">{formik.errors.Email}</div>
                    <TextField type="text" required name="Mobile" onChange={formik.handleChange} label="Mobile" className="form-control mb-1" ></TextField>
                    <div className="text-danger mb-1">{formik.errors.Mobile}</div>
                    <Button color="error" variant="contained"  className="form-control mb-3" type="submit">Register</Button>
                </form>
                <span>Have an account?<Link className="text-decoration-none" to="/login"> SignIn here.</Link></span>
            </div>
        </div>
    )
}