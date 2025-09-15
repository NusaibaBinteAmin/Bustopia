package com.example.BusTopia.Controller;

import com.example.BusTopia.DTO.BusSearchResult;
import com.example.BusTopia.Repository.BusRepository;
import com.example.BusTopia.Repository.PriceMappingRepository;
import com.example.BusTopia.Tables.Bus;
import com.example.BusTopia.Tables.PriceMapping;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController                 // ei class gula front end er request handle korbe
@RequestMapping("/api/bus")     // front end er je request /api/bus            /api/bus/companies
public class BusController {

    @Autowired
    private BusRepository busRepository;         //important

    @Autowired
    private PriceMappingRepository priceMappingRepository;

    public static class BusCompanyInfo {            //important
        public String companyName;
        public Long numberOfBuses;
        public String averageRating; // "N/A" for now
        public String description;
        public String samplePhoto; // Photo from one of the company's buses

        public BusCompanyInfo(String companyName, Long numberOfBuses, String averageRating, String description, String samplePhoto) {
            this.companyName = companyName;
            this.numberOfBuses = numberOfBuses;
            this.averageRating = averageRating;
            this.description = description;
            this.samplePhoto = samplePhoto;
        }
    }

    @GetMapping("/companies")                                             //important
    public List<BusCompanyInfo> getAllBusCompanies() {
        List<String> companyNames = busRepository.findDistinctCompanyNames();  // 10 ta company ase
        List<BusCompanyInfo> companies = new ArrayList<>();

        for (String companyName : companyNames) {
            Long busCount = busRepository.countByCompanyName(companyName);
            
            // Get a sample photo from one of the company's buses
            List<Bus> companyBuses = busRepository.findByCompanyName(companyName);
            String samplePhoto = null;
            if (!companyBuses.isEmpty()) {
                // Find the first bus with a photo
                for (Bus bus : companyBuses) {
                    if (bus.getPhoto() != null && !bus.getPhoto().trim().isEmpty()) {
                        samplePhoto =  bus.getPhoto();
                        break;
                    }
                }
            }
            
            // If no photo found, use a default based on company name
            if (samplePhoto == null) {
                // Map company names to available images
                String imageName = getDefaultImageForCompany(companyName);
                if (imageName != null) {
                    samplePhoto = "static/bus_images/" + imageName;
                }
            }
            
            companies.add(new BusCompanyInfo(
                companyName,
                busCount,
                "N/A", // Average rating placeholder
                "Bus transportation services", // Generic description
                samplePhoto // Sample photo from company's buses
            ));
        }

        return companies;
    }

    @GetMapping("/company/{companyName}")
    public List<Bus> getBusesByCompany(@PathVariable String companyName) {
        return busRepository.findByCompanyName(companyName);
    }

    @GetMapping("/stops")
    public List<String> getAllStops() {
        List<Bus> allBuses = busRepository.findAll();
        List<String> allStops = new ArrayList<>();
        
        for (Bus bus : allBuses) {
            if (bus.getRoute() != null && bus.getRoute().getStops() != null) {
                for (String stop : bus.getRoute().getStops()) {
                    if (stop != null && !stop.trim().isEmpty() && !allStops.contains(stop)) {
                        allStops.add(stop);
                    }
                }
            }
        }
        
        // Sort alphabetically for better user experience
        allStops.sort(String::compareToIgnoreCase);
        return allStops;
    }

    @GetMapping("/search")
    public List<BusSearchResult> searchBuses(
            @RequestParam String source,
            @RequestParam String destination,
            @RequestParam(required = false) String category) {
        
        List<BusSearchResult> results = new ArrayList<>();
        
        // Get all buses
        List<Bus> allBuses = busRepository.findAll();
        
        for (Bus bus : allBuses) {
            // Check if bus route contains both source and destination stops
            if (bus.getRoute() != null && bus.getRoute().getStops() != null) {
                List<String> stops = bus.getRoute().getStops();
                
                // Check if both source and destination are in the route
                if (stops.contains(source) && stops.contains(destination)) {
                    // Check if source comes before destination
                    int sourceIndex = stops.indexOf(source);
                    int destinationIndex = stops.indexOf(destination);
                    
                    if (sourceIndex < destinationIndex) {
                        // Check category filter if provided
                        if (category == null || category.isEmpty() || bus.getCategory().equals(category)) {
                            BusSearchResult result = new BusSearchResult();
                            result.setBusId(bus.getBusId());
                            result.setCompanyName(bus.getCompanyName());
                            result.setLicenseNo(bus.getLicenseNo());
                            result.setCategory(bus.getCategory());
                            result.setStartTime(bus.getStartTime());
                            result.setPhoto(bus.getPhoto());
                            
                            // Get price from Price_mapping table (bidirectional search)
                            Optional<PriceMapping> priceMapping = priceMappingRepository.findByCategoryAndStops(
                                bus.getCategory(), source, destination);
                            double price = priceMapping.map(PriceMapping::getPrice).orElse(0.0);
                            result.setPrice(price);
                            
                            results.add(result);
                        }
                    }
                }
            }
        }
        
        return results;
    }



    private String getDefaultImageForCompany(String companyName) {
        // Map company names to available images
        String lowerCompanyName = companyName.toLowerCase();
        
        if (lowerCompanyName.contains("desh") || lowerCompanyName.contains("travels")) {
            return "deshtravels.jpg";
        } else if (lowerCompanyName.contains("ena")) {
            return "ena.jpg";
        } else if (lowerCompanyName.contains("green")) {
            return "greenline.jpg";
        } else if (lowerCompanyName.contains("hanif")) {
            return "hanif.jpg";
        } else if (lowerCompanyName.contains("nabil")) {
            return "nabil.jpg";
        } else if (lowerCompanyName.contains("royal")) {
            return "royalcoach.jpg";
        } else if (lowerCompanyName.contains("shyamoli")) {
            return "shyamoli.jpg";
        } else if (lowerCompanyName.contains("silk")) {
            return "silkline.jpg";
        } else if (lowerCompanyName.contains("soudia")) {
            return "soudia.jpg";
        } else if (lowerCompanyName.contains("sr")) {
            return "SR.jpg";
        }
        return "hanif.jpg";
    }
}
