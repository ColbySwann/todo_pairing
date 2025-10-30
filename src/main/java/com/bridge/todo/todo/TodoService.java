package com.bridge.todo.todo;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;

@Service
public class TodoService {

    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    };

    public List<Todo> getAllTodos() {
        return todoRepository.findByHiddenFalse();
    }

    public Todo addTodo(Todo todoToAdd) {
        todoToAdd.setHidden(false);
        return todoRepository.save(todoToAdd);
    }

    public void toggleStatus(Integer todoId) throws NoSuchElementException {
        Todo currentTodo = todoRepository.findById(todoId).orElseThrow();
        if (currentTodo.getStatus().equals("incomplete")) {
            currentTodo.setStatus("complete");
        } else {
            currentTodo.setStatus("incomplete");
        }
        todoRepository.save(currentTodo);
    }

    public void updateTodo(Todo updatedTodo) throws NoSuchElementException {
        todoRepository.findById(updatedTodo.getId()).orElseThrow();
        todoRepository.save(updatedTodo);
    }

    public void archiveTodo(Todo hiddenTodo) {
        Todo updatedTodo = todoRepository.findById(hiddenTodo.getId()).orElseThrow();
        updatedTodo.setHidden(!hiddenTodo.getHidden());
        todoRepository.save(updatedTodo);
    }

    public List<Todo> getAllArchivedTodos() {
        return todoRepository.findByHiddenTrue();
    }

    public void hardDelete(Integer id) {
        todoRepository.findById(id).orElseThrow();
        todoRepository.deleteById(id);
    }
}
