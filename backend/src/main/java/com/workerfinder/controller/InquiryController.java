package com.workerfinder.controller;

import com.workerfinder.model.Inquiry;
import com.workerfinder.repository.InquiryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/inquiries")
public class InquiryController {

    @Autowired
    private InquiryRepository inquiryRepository;

    @GetMapping
    public List<Inquiry> getAllInquiries() {
        return inquiryRepository.findAll();
    }

    @GetMapping("/worker/{workerId}")
    public List<Inquiry> getInquiriesByWorker(@PathVariable String workerId) {
        return inquiryRepository.findByWorkerId(workerId);
    }

    @GetMapping("/customer/{customerId}")
    public List<Inquiry> getInquiriesByCustomer(@PathVariable String customerId) {
        return inquiryRepository.findByCustomerId(customerId);
    }

    @PostMapping
    public Inquiry createInquiry(@RequestBody Inquiry inquiry) {
        return inquiryRepository.save(inquiry);
    }

    @PutMapping("/{id}/status")
    public Inquiry updateInquiryStatus(@PathVariable String id, @RequestBody Map<String, String> body) {
        Inquiry inquiry = inquiryRepository.findById(id).orElseThrow();
        inquiry.setStatus(body.get("status"));
        return inquiryRepository.save(inquiry);
    }
}
