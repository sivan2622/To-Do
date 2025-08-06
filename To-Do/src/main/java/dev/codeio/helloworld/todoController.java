package dev.codeio.helloworld;

import dev.codeio.helloworld.models.Todo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:8081") // replace with actual frontend origin


@RestController
@RequestMapping("/todo")
public class todoController {
    @Autowired
    private todoservice TodoService;
    @GetMapping
    ResponseEntity<List<Todo>> getTodos() {
        return new ResponseEntity<List<Todo>>(TodoService.getTodo(),HttpStatus.OK);
    }
    @GetMapping("/{id}")
    ResponseEntity<Todo> getTodoById(@PathVariable Long id){
        return new ResponseEntity<>(TodoService.getTodoById(id),HttpStatus.OK);
    }


    @PostMapping("/win")
    ResponseEntity<Todo> createUser(@RequestBody Todo todo){
        return new ResponseEntity<>(TodoService.createTodo(todo),HttpStatus.CREATED);
    }
    @PutMapping("/hi")
    ResponseEntity<Todo> updateTodoById(@RequestBody Todo todo)
    {
        return new ResponseEntity<>(TodoService.updatetodo(todo),HttpStatus.OK);
    }
    @DeleteMapping("/{id}")
    void deletetodoById(@PathVariable Long id)
    {
        TodoService.deletetodoById(id);
    }


}
