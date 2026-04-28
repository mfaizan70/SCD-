import { Injectable } from '@nestjs/common';

@Injectable()
export class TodoService {

  private todos: any[] = [];   // 👈 error fix (type define)

  getAllTodos() {
    return this.todos;
  }

  createTodo(todo: any) {
    const newTodo = {
      id: Date.now(),
      title: todo.title,
      completed: todo.completed,
      email: todo.email
    };

    this.todos.push(newTodo);

    return {
      message: "Todo added successfully",
      todo: newTodo
    };
  }

}