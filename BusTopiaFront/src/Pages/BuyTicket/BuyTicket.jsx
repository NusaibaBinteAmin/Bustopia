import { useState, useEffect } from "react";
import { Navbar } from "../../components/Navbar/Navbar";
import { getAllStops, searchBuses } from "../../services/apiCall";
import { toast } from 'react-toastify';

export function BuyTicket() {
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [coachType, setCoachType] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [stops, setStops] = useState([]);
  const [loadingStops, setLoadingStops] = useState(true);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    async function fetchStops() {
      try {
        const stopsData = await getAllStops();
        setStops(stopsData);
      } catch (error) {
        toast.error("Failed to load stops");
        console.error("Error fetching stops:", error);
      } finally {
        setLoadingStops(false);
      }
    }

    fetchStops();
  }, []);

  async function handleSearch(e) {
    e.preventDefault();
    
    if (!fromLocation || !toLocation) {
      toast.error("Please select both source and destination");
      return;
    }
    
    if (!travelDate) {
      toast.error("Please select travel date");
      return;
    }

    setIsSearching(true);
    setHasSearched(true);

    try {
      const results = await searchBuses(fromLocation, toLocation, coachType);
      setSearchResults(results);
      
      if (results.length === 0) {
        toast.info("No buses found for your search criteria");
      } else {
        toast.success(`Found ${results.length} bus(es) for your journey`);
      }
    } catch (error) {
      toast.error("Failed to search buses. Please try again.");
      console.error("Search error:", error);
    } finally {
      setIsSearching(false);
    }
  }

  function handleReset() {
    setFromLocation("");
    setToLocation("");
    setCoachType("");
    setTravelDate("");
    setSearchResults([]);
    setHasSearched(false);
  }

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow">
              <div className="card-header bg-primary text-white text-center">
                <h4 className="mb-0">
                  <i className="bi bi-ticket me-2"></i>
                  Buy Bus Ticket
                </h4>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSearch}>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label htmlFor="fromLocation" className="form-label">
                        <i className="bi bi-geo-alt me-1"></i>
                        From
                      </label>
                                             <select 
                         id="fromLocation"
                         className="form-select"
                         value={fromLocation}
                         onChange={(e) => setFromLocation(e.target.value)}
                         required
                         disabled={loadingStops}
                       >
                         <option value="">
                           {loadingStops ? "Loading stops..." : "Select Source"}
                         </option>
                         {stops.map((stop, index) => (
                           <option key={index} value={stop}>
                             {stop}
                           </option>
                         ))}
                       </select>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="toLocation" className="form-label">
                        <i className="bi bi-geo-alt-fill me-1"></i>
                        To
                      </label>
                                             <select 
                         id="toLocation"
                         className="form-select"
                         value={toLocation}
                         onChange={(e) => setToLocation(e.target.value)}
                         required
                         disabled={loadingStops}
                       >
                         <option value="">
                           {loadingStops ? "Loading stops..." : "Select Destination"}
                         </option>
                         {stops.map((stop, index) => (
                           <option key={index} value={stop}>
                             {stop}
                           </option>
                         ))}
                       </select>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label htmlFor="travelDate" className="form-label">
                        <i className="bi bi-calendar me-1"></i>
                        Travel Date
                      </label>
                      <input 
                        type="date"
                        id="travelDate"
                        className="form-control"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="coachType" className="form-label">
                        <i className="bi bi-bus-front me-1"></i>
                        Coach Type
                      </label>
                      <select 
                        id="coachType"
                        className="form-select"
                        value={coachType}
                        onChange={(e) => setCoachType(e.target.value)}
                      >
                        <option value="">Any Type</option>
                        <option value="AC">AC</option>
                        <option value="Non-AC">Non-AC</option>
                      </select>
                    </div>
                  </div>

                  <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                    <button 
                      type="button" 
                      className="btn btn-outline-secondary"
                      onClick={handleReset}
                    >
                      <i className="bi bi-arrow-clockwise me-1"></i>
                      Reset
                    </button>
                                         <button 
                       type="submit" 
                       className="btn btn-primary"
                       disabled={isSearching}
                     >
                       {isSearching ? (
                         <>
                           <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                           Searching...
                         </>
                       ) : (
                         <>
                           <i className="bi bi-search me-1"></i>
                           Search Buses
                         </>
                       )}
                     </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Search Results */}
        {hasSearched && (
          <div className="row mt-4">
            <div className="col-12">
              <h5 className="mb-3">
                <i className="bi bi-list-ul me-2"></i>
                Search Results {searchResults.length > 0 && `(${searchResults.length} found)`}
              </h5>
              
              {searchResults.length === 0 ? (
                <div className="alert alert-info">
                  <i className="bi bi-info-circle me-2"></i>
                  No buses found matching your search criteria. Try adjusting your search parameters.
                </div>
              ) : (
                <div className="row">
                  {searchResults.map((bus, index) => (
                    <div key={index} className="col-md-6 col-lg-4 mb-4">
                      <div className="card h-100 shadow-sm">
                        <div className="card-header bg-light">
                          <div className="d-flex justify-content-between align-items-center">
                            <h6 className="mb-0 text-primary">{bus.companyName}</h6>
                            <span className="badge bg-secondary">{bus.category}</span>
                          </div>
                        </div>
                        
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <small className="text-muted">License: {bus.licenseNo}</small>
                            <strong className="text-success">৳{bus.price}</strong>
                          </div>
                          
                          <div className="mb-3">
                            <small className="text-muted">
                              <i className="bi bi-clock me-1"></i>
                              Departure: {bus.startTime}
                            </small>
                          </div>

                          <div className="mb-3">
                            <small className="text-muted">
                              <i className="bi bi-arrow-right me-1"></i>
                              {fromLocation} → {toLocation}
                            </small>
                          </div>
                        </div>
                        
                        <div className="card-footer bg-transparent">
                          <div className="d-grid gap-2">
                            <button className="btn btn-outline-info btn-sm">
                              <i className="bi bi-info-circle me-1"></i>
                              View Details
                            </button>
                            <button className="btn btn-primary btn-sm">
                              <i className="bi bi-ticket me-1"></i>
                              Book Now
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
