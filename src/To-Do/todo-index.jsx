import { BrowserRouter, Route, Routes, Link } from "react-router-dom"
import { TodoHome } from "./todo-home"
import { TodoLogin } from "./todo-login"
import { TodoRegister } from "./todo-register"
import { DashBoard } from "./tod-dashboard"
import { TodoAdd } from "./todo-add"
import { TodoEdit } from "./todo-edit"

export function TodoIndex() {
    return (
        <div className="container-fluid ">
            <BrowserRouter>
                <header className="p-3  bg-primary-subtle">
                    <div className="fw-bold h3 text-primary">
                        <Link className="bi bi-house-fill text-black" to="/"></Link>PlanMaster
                    </div>

                </header>
                <section>
                    <Routes>
                        <Route path="/" element={<TodoHome />}></Route>
                        <Route path="/login" element={<TodoLogin />}></Route>
                        <Route path="/register" element={<TodoRegister />}></Route>
                        <Route path="/dashboard" element={<DashBoard />}>
                            <Route path="add" element={<TodoAdd />}></Route>
                            <Route path="edit/:id" element={<TodoEdit />}></Route>
                        </Route>
                    </Routes>
                </section>
            </BrowserRouter>
        </div>
    )
}