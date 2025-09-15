import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import { resetPassword } from "../../services/apiCall";

export function ResetPassword(){

    const {id}= useParams();
    const [password, setPassword]= useState("");
    const [confirmPassword, setConfirmPassword]= useState("");

    function handlePasswordChange(e){
        //console.log(e.target.value);
        setPassword(e.target.value);
    }

    function handleConfirmPasswordChange(e){
        //console.log(e.target.value);
        setConfirmPassword(e.target.value);
    }

    async function handleSubmit(e){
      e.preventDefault();
      if (password !== confirmPassword) {
        toast.warning("Passwords do not match");
        console.log(password, confirmPassword);
        return;
      } 

      try{
        await resetPassword(id,password);
        toast.success("Password reset successful");
        <Link to="/login" style={{ color: "#393f81" }}></Link>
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
                        <label className="form-label" htmlFor="password">
                          Enter New Password
                        </label>
                        <input
                          type="password"
                          id="password"
                          className="form-control form-control-lg"
                          value ={password}
                          onChange={handlePasswordChange}
                          required
                        />
                      </div>

                      <div data-mdb-input-init className="form-outline mb-4">
                        <label className="form-label" htmlFor="confirmPassword">
                          Re-enter New Password
                        </label>
                        <input
                          type="password"
                          id="confirmPassword"
                          className="form-control form-control-lg"
                          value={confirmPassword}
                          onChange={handleConfirmPasswordChange}
                          required
                        />
                      </div>

                      <div className="d-flex justify-content-center pt-3">
                        <button
                          type="submit"
                          className="btn btn-warning btn-lg "
                        >
                          Reset Password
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