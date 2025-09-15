package com.example.BusTopia.Repository;

import com.example.BusTopia.Tables.PriceMapping;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PriceMappingRepository extends JpaRepository<PriceMapping, Integer> {
    
    @Query("SELECT pm FROM PriceMapping pm WHERE pm.category = :category AND pm.stop1 = :stop1 AND pm.stop2 = :stop2")
    Optional<PriceMapping> findByCategoryAndStop1AndStop2(String category, String stop1, String stop2);
    
    @Query("SELECT pm FROM PriceMapping pm WHERE pm.category = :category AND ((pm.stop1 = :source AND pm.stop2 = :destination) OR (pm.stop1 = :destination AND pm.stop2 = :source))")
    Optional<PriceMapping> findByCategoryAndStops(String category, String source, String destination);
}
