package dev.codeio.helloworld;

import dev.codeio.helloworld.models.Todo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class todoservice {
    @Autowired
   private todorepository TodoRepository;
    public Todo createTodo(Todo todo)
    {
        return TodoRepository.save(todo);
    }
    public Todo getTodoById(Long id)
    {
        return TodoRepository.findById(id).orElseThrow(()-> new RuntimeException("not found"));
    }
   public List<Todo> getTodo(){
        return TodoRepository.findAll();
   }
   public Todo updatetodo(Todo todo)
   {
       return TodoRepository.save(todo);
   }
   public void deletetodoById(long id)
   {
        TodoRepository.delete(getTodoById(id));
   }
    public void deletetodo(Todo todo)
    {
        TodoRepository.delete(todo);
    }
}
