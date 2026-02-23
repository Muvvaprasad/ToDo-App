import { TodoLogin } from "./todo-login";
import { TodoRegister } from "./todo-register";


export function TodoHome() {
    return (
        <div className="container-fluid">
            <div className="row mt-4">
                <div className="col rounded">
                    <img src="todo-idea.jpg" height={480} width={700} />
                </div>
                <div className="col">
                    <ul class="nav nav-pills">

                        <li class="nav-item w-50">
                            <a class="nav-link active text-center" data-bs-toggle="tab" aria-current="page" href="#login">SignIn</a>
                        </li>
                        <li class="nav-item w-50">
                            <a class="nav-link text-center" data-bs-toggle="tab" href="#register">SignUp</a>
                        </li>

                    </ul>
                    <div class="tab-content mt-3">
                        <div class="tab-pane fade show active"  id="login">
                           <TodoLogin/> 
                        </div>
                        <div class="tab-pane fade" id="register">
                            <TodoRegister/>
                        </div>
                    </div>
                </div>
            </div>
            <footer className=" bg-black text-white text-center mt-5 p-2">
                    
                        <p>This site belongs to prasad &copy; 2026</p>
                </footer>
        </div>
    )
}