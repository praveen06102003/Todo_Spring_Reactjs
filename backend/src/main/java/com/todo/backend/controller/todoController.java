package com.todo.backend.controller;

import com.todo.backend.entity.status;
import com.todo.backend.entity.todo;
import com.todo.backend.repository.todoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:5173")
public class todoController {

    @Autowired
    private todoRepository repo;

    @GetMapping
    public List<todo> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public todo create(@RequestBody todo todo) {
        return repo.save(todo);
    }

    @PutMapping("/{id}")
    public todo update(@PathVariable Long id, @RequestBody todo updated) {
        todo existing = repo.findById(id).orElseThrow();
        existing.setTitle(updated.getTitle());
        existing.setDescription(updated.getDescription());
        return repo.save(existing);
    }

    @PatchMapping("/{id}/status")
    public todo updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        todo existing = repo.findById(id).orElseThrow();
        status newStatus = status.valueOf(body.get("status"));
        existing.setStatus(newStatus);
        return repo.save(existing);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable long id) {
        repo.deleteById(id);
    }
}

