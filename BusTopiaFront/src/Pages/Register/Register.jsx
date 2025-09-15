import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/apiCall";
import { toast } from 'react-toastify';

export function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [gender, setGender] = useState("");
  
  const navigate = useNavigate();

  function fullNameChangeHandler(e) {
    setFullName(e.target.value);
  }

  function emailChangeHandler(e) {
    setEmail(e.target.value);
  }

  function passwordChangeHandler(e) {
    setPassword(e.target.value);
  }

  function confirmPasswordChangeHandler(e) {
    setConfirmPassword(e.target.value);
  }

  function genderChangeHandler(e) {
    setGender(e.target.value);
  }

  async function registerHandler(e) {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      const userData = {
        fullName,
        email,
        password,
        gender,
      };
      
      await registerUser(userData);
      toast.success("Registration successful!");
      navigate("/login");
      
    } catch (error) {
      toast.error("Registration failed: " + error.message);
    }
  }


  return (
    <>
      <section className="h-100 bg-dark">
        <div className="container py-5 h-100">
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col">
              <div className="card card-registration my-4">
                <div className="row g-0">
                  <div className="col-xl-6 d-none d-xl-block">
                    <img
                      src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/img4.webp"
                      alt="Sample photo"
                      className="img-fluid"
                      style={{
                        borderTopLeftRadius: ".25rem",
                        borderBottomLeftRadius: ".25rem",
                      }}
                    />
                  </div>
                  <div className="col-xl-6">
                    <div className="card-body p-md-5 text-black">
                      <div className="d-flex align-items-center mb-4">
                        <i
                          className="bi bi-bus-front fs-2 me-3"
                          style={{ color: "#ff6219" }}
                        ></i>
                        <span className="h1 fw-bold mb-0">Bustopia</span>
                      </div>
                      
                      <h3 className="mb-5 text-uppercase"> registration form</h3>

                      <form onSubmit={registerHandler}>
                        <div data-mdb-input-init className="form-outline mb-4">
                          <label className="form-label" htmlFor="fullName">
                            Full name
                          </label>
                          <input
                            type="text"
                            id="fullName"
                            className="form-control form-control-lg"
                            value={fullName}
                            onChange={fullNameChangeHandler}
                            required
                          />
                        </div>

                        <div data-mdb-input-init className="form-outline mb-4">
                          <label className="form-label" htmlFor="email">
                            Email ID
                          </label>
                          <input
                            type="email"
                            id="email"
                            className="form-control form-control-lg"
                            value={email}
                            onChange={emailChangeHandler}
                            required
                          />
                        </div>

                        <div data-mdb-input-init className="form-outline mb-4">
                          <label className="form-label" htmlFor="password">
                            Password
                          </label>
                          <input
                            type="password"
                            id="password"
                            className="form-control form-control-lg"
                            value={password}
                            onChange={passwordChangeHandler}
                            required
                          />
                        </div>

                        <div data-mdb-input-init className="form-outline mb-4">
                          <label className="form-label" htmlFor="confirmPassword">
                            Confirm Password
                          </label>
                          <input
                            type="password"
                            id="confirmPassword"
                            className="form-control form-control-lg"
                            value={confirmPassword}
                            onChange={confirmPasswordChangeHandler}
                            required
                          />
                        </div>

                        <div className="d-md-flex justify-content-start align-items-center mb-4 py-2">
                          <h6 className="mb-0 me-4">Gender: </h6>

                          <div className="form-check form-check-inline mb-0 me-4">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="gender"
                              id="femaleGender"
                              value="female"
                              checked={gender === "female"}
                              onChange={genderChangeHandler}
                              required
                            />
                            <label className="form-check-label" htmlFor="femaleGender">
                              Female
                            </label>
                          </div>

                          <div className="form-check form-check-inline mb-0 me-4">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="gender"
                              id="maleGender"
                              value="male"
                              checked={gender === "male"}
                              onChange={genderChangeHandler}
                              required
                            />
                            <label className="form-check-label" htmlFor="maleGender">
                              Male
                            </label>
                          </div>

                          <div className="form-check form-check-inline mb-0">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="gender"
                              id="otherGender"
                              value="other"
                              checked={gender === "other"}
                              onChange={genderChangeHandler}
                              required
                            />
                            <label className="form-check-label" htmlFor="otherGender">
                              Other
                            </label>
                          </div>
                        </div>

                        <div className="d-flex justify-content-center pt-3">
                          
                          <button
                            type="submit"
                            className="btn btn-warning btn-lg "
                          >
                            Submit form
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
          </div>
        </div>
      </section>
    </>
  );
} 