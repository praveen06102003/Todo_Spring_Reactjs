package com.todo.backend.repository;


import com.todo.backend.entity.todo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface todoRepository extends JpaRepository<todo, Long> {

}
