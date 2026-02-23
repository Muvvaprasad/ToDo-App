import { TextField, Button } from "@mui/material"
import axios from "axios";
import { useFormik } from "formik"
import { useCookies } from "react-cookie";
import { Link, useNavigate } from "react-router-dom"
import * as yup from "yup";
export function TodoLogin() 
{
    const isLogin=location.pathname==="/login";
    const navigate=useNavigate();
    const[cookie,setCookie,removeCookie]=useCookies(['user_name','user_email'])
    const formik = useFormik({
        initialValues: {
            UserName: "",
            Password: ""
        },
        // validationSchema: yup.object({
        //     UserName: yup.string().min(5, "Too short").max(20, "Too long"),
        //     Password: yup.string().min(6, "Password must be at least 6 characters")
        // }),
        onSubmit: (Credentials) => {
            axios.get(`http://localhost:3000/users`)
            .then((res)=>{
                var userObj=res.data.find(item=>item.UserName===Credentials.UserName)
                if(userObj)
                {
                     if(userObj.Password===Credentials.Password)
                     {
                        setCookie("user_name",userObj.UserName)
                        setCookie("user_email",userObj.Email)
                       
                        navigate('/dashboard')
                     }
                     else
                     {
                        alert('Invalid Password')
                     }
                }
                else
                {
                    alert('Invalid UserName')
                }
            })
        }
    })
    return (
        <div className={`container-fluid d-flex justify-content-center  ${isLogin?"mt-3":"mt-1"}`}>
            <div className={`${isLogin?"w-50":"w-100"} ${isLogin?"mt-5":"mt-1"} p-4 rounded ${isLogin?" shadow shadow-lg":""} bg-body-tertiary`}>
                <form onSubmit={formik.handleSubmit}>
                    <h2 className="text-center">Login</h2>
                    <TextField label="UserName" required name="UserName" onChange={formik.handleChange} variant="standard" className="form-control mb-3"></TextField>
                    {/* <div className="text-danger mb-1">{formik.errors.UserName}</div> */}
                    <TextField label="Password" required name="Password" onChange={formik.handleChange} variant="standard" className="form-control mb-3"></TextField>
                    {/* <div className="text-danger mb-1">{formik.errors.Password}</div> */}
                    <Button color="success" variant="contained" type="submit" className="form-control mb-3">Login</Button>
                </form>
                <span>Don't you have account?<Link className="text-decoration-none" to="/register"> SignUp here.</Link></span>
            </div>
        </div>
    )
}