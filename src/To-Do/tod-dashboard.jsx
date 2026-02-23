import axios from "axios";
import { useCallback, useEffect, useMemo, useState } from "react"
import { useCookies } from "react-cookie"
import { Outlet, useLocation, useNavigate } from "react-router-dom"
import { Link } from "react-router-dom";
import { useFormik } from "formik"
import moment from "moment";
import './todo.css'
import { useDispatch, useSelector } from "react-redux";
import { TodoStore } from "./todo-store";
import { addToArchive } from "./todo-slice";

export function DashBoard() {
    let location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [appointments, setAppointments] = useState([{ username: null, title: null, description: null, date: Date }])
    const [cookie, setCookie, removeCookie] = useCookies(['user_name', 'user_email'])
    const [search, setSearch] = useState('');

    const LoadAppointments = useCallback(() => {
        axios.get(`http://localhost:3000/appointments`)
            .then((res) => {
                var apps = res.data.filter((app) => app.username === cookie['user_name'])
                setAppointments(apps)
            })
    }, [])
    useEffect(() => {
        if (cookie['user_name'] === undefined) {
            navigate('/login')
        }
        else {
            LoadAppointments();
        }
    }, [cookie['user_name'], location])
    //--------------Sign Out---------------//
    const SignOut = useCallback(() => {
        removeCookie('user_name')
        removeCookie('user_email')
        window.location.reload();
        navigate('/login')
    }, [removeCookie, navigate])

    //------------------------Delete--------------------//
    const handleDelete = useCallback((id) => {
        let choice = confirm('Do you want to delete your wish')
        if (choice === true) {
            axios.delete(`http://localhost:3000/appointments/${id}`)
                .then(() => {
                    console.log('Your wish deleted')
                    window.location.reload();
                })
        }
    }, [appointments])

   // -------------------filtering--------------------//
     const filteredApps=useMemo(()=>{
        let filterList=[...appointments]
        if(!search)
            filterList=[...filterList]
        else
            filterList=filterList.filter((item)=>item.title?.toLowerCase().includes(search.toLowerCase()))
        return filterList;

     },[appointments,search])

    
    
    function handleSearch(e)
    {
        setSearch(e.target.value)
    }
    //------------Archive-------------------//
    function handleArchive(app) {
        dispatch(addToArchive(app));
        alert("Appiontment archieved")
    }
    const countArchive = useSelector(state => state.archiveCount)
    const listArchive = useSelector(state => state.archiveList)
    return (

        <div className="container-fluid mt-2">
            <div role="header" className="d-flex justify-content-between align-items-center bg-light">
                <button className=" btn btn-light"><Link to="add" className="text-decoration-none h3 text-black bi bi-plus-circle-fill">Add</Link>
                </button>
                <div className=" w-25">
                    <input type="text" placeholder="Search title" onChange={handleSearch}  className="form-control " />

                </div>
                <div>
                    <div className="d-flex justify-content-between align-items-center p-3">
                        {/*Off canvas starts*/}
                         <button className="btn btn-light mx-4" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasWithBothOptions" aria-controls="offcanvasWithBothOptions">
                            <span className="bi bi-archive-fill">{countArchive}</span>
                        </button>

                        <div className="offcanvas offcanvas-end" data-bs-scroll="true" tabIndex="-1" id="offcanvasWithBothOptions" aria-labelledby="offcanvasWithBothOptionsLabel">
                            <div className="offcanvas-header">
                                <h5 className="offcanvas-title" id="offcanvasWithBothOptionsLabel">Archieved Appointments</h5>
                                <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                            </div>
                            <div className="offcanvas-body">
                                {listArchive.length === 0 ?(<p>No archived appointments</p>):
                                    (
                                        listArchive.map((archive) =>
                                            <div className="card mb-3">
                                                <div className="card-body">
                                                    <h4>{archive.title}</h4>
                                                    <p>{archive.description}</p>
                                                    <p>{moment(archive.date).format('dddd DD,MMM YYYY')}</p>
                                                </div>
                                            </div>
                                        )
                                    )
                                }
                            </div>
                        </div> 
                        {/*Off canvas ends*/}
                        <div>
                            {/*-----------DropDown Starts-------------- */}
                            <div className="dropdown">
                                <button className="btn btn-light fw-bold bi bi-three-dots-vertical rounded" type="button" data-bs-toggle="dropdown" aria-expanded="false">

                                </button>
                                <ul className="dropdown-menu">
                                    <li><div id="cursor" className="dropdown-item bi bi-gear-fill" href="#"> Settings</div></li>
                                    <li><div id="cursor" className="dropdown-item bi bi-person-circle" href="#"> {cookie['user_name']}</div>
                                    </li>
                                    <li><div id="cursor" onClick={SignOut} className="dropdown-item bi bi-box-arrow-right" href="#"> Sign Out</div></li>
                                </ul>
                            </div>
                            {/*-----------DropDown Ends-------------- */}
                        </div>
                    </div>
                </div>

            </div>
            <div role="section" className="m-3">
                <div className="row">
                    <div className="col">
                        <div className="d-flex flex-wrap overflow-auto">
                            {filteredApps.map((appointment) =>
                                <div key={appointment.id} className="card p-2 m-2 shadow shadow-lg" style={{ width: '270px' }}>
                                    <div className="card-header text-center bg-primary-subtle">
                                        {appointment.title}
                                    </div>
                                    <div className="card-body bg-body-secondary">
                                        <dl>
                                            <dt>Description</dt>
                                            <dd>{appointment.description}</dd>
                                            <dt>Date</dt>
                                            <dd>
                                                {moment(appointment.date).format('dddd,DD MMMM YYYY')}
                                            </dd>
                                        </dl>
                                        <Link to={`edit/${appointment.id}`} className="btn btn-warning bi bi-pencil"></Link>
                                        <button onClick={() => handleDelete(appointment.id)} className="mx-2 btn btn-danger bi bi-trash"></button>
                                        <button onClick={() => handleArchive(appointment)} className="btn btn-secondary bi bi-archive"></button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="col m-2">
                        <Outlet></Outlet>
                    </div>
                </div>
            </div>
        </div>

    )
}