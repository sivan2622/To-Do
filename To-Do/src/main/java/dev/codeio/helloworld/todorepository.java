package dev.codeio.helloworld;

import dev.codeio.helloworld.models.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Component;

//@Component
public interface todorepository extends JpaRepository<Todo, Long> {

}
