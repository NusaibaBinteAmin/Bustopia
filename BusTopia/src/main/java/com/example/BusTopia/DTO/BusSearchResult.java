package com.example.BusTopia.DTO;

import java.time.LocalTime;

public class BusSearchResult {
    private Integer busId;
    private String companyName;
    private String licenseNo;
    private String category;
    private LocalTime startTime;
    private String photo;
    private double price;

    // Constructors
    public BusSearchResult() {}

    // Getters and setters
    public Integer getBusId() { return busId; }
    public void setBusId(Integer busId) { this.busId = busId; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getLicenseNo() { return licenseNo; }
    public void setLicenseNo(String licenseNo) { this.licenseNo = licenseNo; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public LocalTime getStartTime() { return startTime; }
    public void setStartTime(LocalTime startTime) { this.startTime = startTime; }

    public String getPhoto() { return photo; }
    public void setPhoto(String photo) { this.photo = photo; }

    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }
}
