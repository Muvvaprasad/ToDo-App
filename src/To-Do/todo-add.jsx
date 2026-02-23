import axios from "axios"
import { useFormik } from "formik"
import { useCookies } from "react-cookie"
import { useNavigate } from "react-router-dom"
import { useLocation } from "react-router-dom"
export function TodoAdd() {
    const navigate=useNavigate()
    const[cookie,setCookie,removeCookie]=useCookies(['user_name','User_email'])
    const formik = useFormik({
        initialValues: {
            title: "",
            description: "",
            date: new Date(),
            username: cookie['user_name']
        },
        onSubmit: ((res) => {
            axios.post(`http://localhost:3000/appointments`,res)
            .then(()=>{
             console.log('Your wish added')
             navigate('/dashboard')
            })
     
        })
    })
    return (
        <div className="container-fluid">
             <form onSubmit={formik.handleSubmit} className="w-75 border border-secondary rounded p-4">
                <h2 className="text-center">Add Your Wish</h2><hr className="text-primary bg-body-tertiary"></hr>
               <dl>
                  <dt>Title</dt>
                  <dd><input type="text" name="title" onChange={formik.handleChange} className="form-control" /></dd>
                  <dt>Description</dt>
                  <dd><textarea cols={20} rows={5} type="text" name="description" onChange={formik.handleChange} className="form-control" /></dd>
                  <dt>Date</dt>
                  <dd><input type="date" name="date" onChange={formik.handleChange} className="form-control" /></dd>
               </dl>
               <button type="submit"  className="btn btn-success form-control">Add</button>
           </form>  

            
        </div>
    )
}