package com.example.BusTopia.Repository;

import com.example.BusTopia.Tables.Bus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BusRepository extends JpaRepository<Bus, Integer> {
    
    @Query("SELECT DISTINCT b.companyName FROM Bus b")                   // fromm Bus b select DISTINCT b.companyName
    List<String> findDistinctCompanyNames();
    
    @Query("SELECT COUNT(b) FROM Bus b WHERE b.companyName = :companyName")
    Long countByCompanyName(String companyName);
    
    List<Bus> findByCompanyName(String companyName);
}
