import { TodoService } from './todo.service';
export declare class TodoController {
    private readonly todoService;
    constructor(todoService: TodoService);
    getTodos(): any[];
    addTodo(body: any): {
        message: string;
        todo: {
            id: number;
            title: any;
            completed: any;
            email: any;
        };
    };
}
