package com.workerfinder.repository;

import com.workerfinder.model.Inquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InquiryRepository extends JpaRepository<Inquiry, String> {
    List<Inquiry> findByWorkerId(String workerId);
    List<Inquiry> findByCustomerId(String customerId);
}
