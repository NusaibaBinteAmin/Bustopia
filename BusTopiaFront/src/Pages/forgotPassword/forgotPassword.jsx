import { Link } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import {  forgotPassword } from "../../services/apiCall";

export function ForgotPassword(){

    const [email, setEmail] = useState("");  // email -> variable name, setEmail -> function name
    
    function handleEmailChange(e){
        setEmail(e.target.value);           // e -> e.target.value
    }

    async function handleSubmit(e){
      e.preventDefault();
      // Handle form submission logic here
      try{
        await forgotPassword(email);
        toast.success("Reset link sent to your email");
      }catch(error){
        toast.error(error.message || "Something went wrong");
      }
    }
    return (
      <>
        <section className="h-100 bg-dark">
          <div className="container py-5 h-100">
            <div className="row d-flex justify-content-center align-items-center h-100">
              <div className="col">
                <div className="card card-registration my-4">
                  <div className="card-body p-md-5 text-black">
                    <div className="d-flex align-items-center mb-4">
                      <i
                        className="bi bi-bus-front fs-2 me-3"
                        style={{ color: "#ff6219" }}
                      ></i>
                      <span className="h1 fw-bold mb-0">Bustopia</span>
                    </div>

                    <form onSubmit={handleSubmit}>
                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="email">
                          Email ID
                        </label>
                        <input
                          type="email"
                          id="email"
                          className="form-control form-control-lg"
                          value={email}
                          onChange={handleEmailChange}
                          required
                        />
                      </div>

                      <div className="d-flex justify-content-center pt-3">
                        <button
                          type="submit"
                          className="btn btn-warning btn-lg "
                        >
                          Send Reset Link
                        </button>
                      </div>
                    </form>

                    <div className="text-center mt-4">
                      <p className="mb-0" style={{ color: "#393f81" }}>
                        Already have an account?{" "}
                        <Link to="/login" style={{ color: "#393f81" }}>
                          Login here
                        </Link>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
}