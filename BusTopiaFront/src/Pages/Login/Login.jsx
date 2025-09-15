
//page banate gele react component likhte hoy
//react component just ekta function
//export korbo karon

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/apiCall";
import { toast } from 'react-toastify';

export function Login(){

    const [email , setEmail] = useState("");   // react e variable , variable edit korar function banai
    const [password , setPassword] = useState("");
    
    const navigate = useNavigate();

    function emailChangeHandler(e){
        setEmail(e.target.value);
    }

    function passwordChangeHandler(e){
        setPassword(e.target.value);
    }

    async function loginHandler(e){
        e.preventDefault();
        
        try {
            const credentials = { email, password };
            const response = await loginUser(credentials);
            
            // Save user data to session storage
            sessionStorage.setItem('user', JSON.stringify({
                email: response.email,
                name: response.name,
                status: response.status
            }));
            
            toast.success("Login successful!");
            navigate("/");
            
        } catch (error) {
            toast.error("Login failed: " + error.message);
        }
    }

    function handleGoogleLogin() {
        // Redirect to Spring Security OAuth2 endpoint
        window.location.href = "http://localhost:8080/oauth2/authorization/google";
    }

    return (
      <>
        <div className="container py-5 h-100">
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col col-xl-10">
              <div className="card" style={{ borderRadius: "1rem" }}>
                <div className="row g-0">
                  <div className="col-md-6 col-lg-5 d-none d-md-block">
                    <img
                      src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/img1.webp"
                      alt="login form"
                      className="img-fluid"
                      style={{ borderRadius: "1rem 0 0 1rem" }}
                    />
                  </div>
                  <div className="col-md-6 col-lg-7 d-flex align-items-center">
                    <div className="card-body p-4 p-lg-5 text-black">
                      <form onSubmit={loginHandler}>
                        <div className="d-flex align-items-center mb-3 pb-1">
                          <i
                            className="bi bi-bus-front fs-2 me-3"
                            style={{ color: "#ff6219" }}
                          ></i>

                          <span className="h1 fw-bold mb-0">Bustopia</span>
                        </div>

                        <div data-mdb-input-init className="form-outline mb-4">
                          <label
                            className="form-label"
                            htmlFor="form2Example17"
                          >
                            Email address
                          </label>
                          <input
                            type="email"
                            id="form2Example17"
                            className="form-control form-control-lg"
                            value={email}
                            onChange={emailChangeHandler}
                            required
                          />
                        </div>

                        <div data-mdb-input-init className="form-outline mb-4">
                          <label
                            className="form-label"
                            htmlFor="form2Example27"
                          >
                            Password
                          </label>
                          <input
                            type="password"
                            id="form2Example27"
                            className="form-control form-control-lg"
                            value={password}
                            onChange={passwordChangeHandler}
                            required
                          />
                        </div>

                        <div className="d-flex justify-content-center mb-4">
                          <button
                            data-mdb-button-init
                            data-mdb-ripple-init
                            className="btn btn-dark btn-lg"
                            type="submit"
                          >
                            Login
                          </button>
                        </div>

                        <div className="text-center">
                          <Link
                            className="small text-muted d-block mb-2"
                            to="/forgot-password"
                          >
                            Forgot password?
                          </Link>
                          <p
                            className="mb-2 pb-lg-2"
                            style={{ color: "#393f81" }}
                          >
                            Don't have an account?{" "}
                            <Link to="/register" style={{ color: "#393f81" }}>
                              Register here
                            </Link>
                          </p>
                          <div className="d-flex justify-content-center">
                            <button
                              type="button"
                              className="btn btn-outline-danger d-flex"
                              onClick={handleGoogleLogin}
                            >
                              <i className="bi bi-google me-2"></i>
                              Login with Google
                            </button>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
}