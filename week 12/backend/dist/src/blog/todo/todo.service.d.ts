export declare class TodoService {
    private todos;
    getAllTodos(): any[];
    createTodo(todo: any): {
        message: string;
        todo: {
            id: number;
            title: any;
            completed: any;
            email: any;
        };
    };
}
