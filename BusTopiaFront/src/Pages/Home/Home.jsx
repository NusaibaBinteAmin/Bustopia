import { toast } from "react-toastify";
import { Navbar } from "../../components/Navbar/Navbar";
import { fetchBusCompanies } from "../../services/apiCall"
import { useEffect, useState } from "react";
import { useRef } from "react";

export function Home() {
  
  const [companies, setCompanies] = useState([]);


  async function loadCompanies() {
    try {
      const data = await fetchBusCompanies();
      console.log(data);
      setCompanies(data);
      
    } catch (e) {
      console.error("Error fetching bus companies:", e);
    }
  }

  useEffect(() => {
    loadCompanies();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <div className="row">
          <div className="col-12">
            <div className="text-center">
              <div className="d-flex justify-content-center align-items-center mb-4">
                <i
                  className="bi bi-bus-front"
                  style={{ fontSize: "4rem", color: "#ff6219" }}
                ></i>
              </div>
              <h1 className="display-4 fw-bold mb-3">
                Welcome to <span style={{ color: "#ff6219" }}>Bustopia</span>
              </h1>
              <p className="lead mb-4">
                Your one-stop solution for bus transportation management.
              </p>
            </div>

            {/* Company Cards Section */}
            <div className="row">
              <div className=" mb-4">
                <h2 className="text-center fw-bold mb-4">Our Bus Companies</h2>
              </div>
            </div>
            
            <div className="row g-4">
              {companies && companies.length > 0 ? (
                companies.map((company, index) => (
                  <div key={index} className="col-lg-3 col-md-6 col-sm-12">
                    <div className="card h-100 shadow-sm border-0" style={{ borderRadius: "15px", overflow: "hidden" }}>
                      {/* Company Image */}
                      <div className="position-relative" style={{ height: "200px" }}>
                        <img
                          src={company.samplePhoto ? `http://localhost:8080/${company.samplePhoto}` : "https://via.placeholder.com/300x200?text=Bus+Company"}
                          alt={company.companyName}
                          className="card-img-top"
                          style={{
                            height: "100%",
                            width: "100%",
                            objectFit: "cover"
                          }}
                        />
                        {/* Rating Badge */}
                        <div
                          className="position-absolute top-0 end-0 bg-warning text-dark px-2 py-1 m-2"
                          style={{ borderRadius: "10px", fontSize: "0.8rem", fontWeight: "bold" }}
                        >
                          <i className="bi bi-star-fill me-1"></i>
                          {company.averageRating && company.averageRating !== "N/A" 
                            ? parseFloat(company.averageRating).toFixed(1) 
                            : "N/A"}
                        </div>
                      </div>
                      
                      {/* Card Body */}
                      <div className="card-body d-flex flex-column">
                        {/* Company Name */}
                        <h5 className="card-title fw-bold text-primary mb-2" style={{ color: "#ff6219 !important" }}>
                          {company.companyName}
                        </h5>
                        
                        {/* Description */}
                        <p className="card-text text-muted flex-grow-1" style={{ fontSize: "0.9rem" }}>
                          {company.description || "Professional bus transportation services"}
                        </p>
                        
                        {/* Bus Count */}
                        <div className="d-flex align-items-center justify-content-between mt-auto">
                          <div className="d-flex align-items-center">
                            <i className="bi bi-bus-front text-primary me-2" style={{ color: "#ff6219 !important" }}></i>
                            <span className="text-muted" style={{ fontSize: "0.9rem" }}>
                              {company.numberOfBuses} Buses
                            </span>
                          </div>
                          
                          {/* View Details Button */}
                           <button 
                             className="btn btn-sm btn-outline-warning"
                             style={{ 
                               borderColor: "#ff6219", 
                               color: "#ff6219",
                               borderRadius: "20px",
                               padding: "5px 15px",
                               transition: "all 0.3s ease"
                             }}
                          
                           >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-12 text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3 text-muted">Loading bus companies...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
} 