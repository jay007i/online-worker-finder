package com.workerfinder.controller;

import com.workerfinder.model.Worker;
import com.workerfinder.repository.WorkerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/workers")
public class WorkerController {

    @Autowired
    private WorkerRepository workerRepository;

    @GetMapping
    public List<Worker> getAllWorkers() {
        return workerRepository.findAll();
    }

    @GetMapping("/{id}")
    public Worker getWorkerById(@PathVariable String id) {
        return workerRepository.findById(id).orElse(null);
    }
}
