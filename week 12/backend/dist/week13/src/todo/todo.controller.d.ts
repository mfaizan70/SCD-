import { TodoService } from './todo.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
export declare class TodoController {
    private readonly todoService;
    constructor(todoService: TodoService);
    create(dto: CreateTodoDto): import("@prisma/client").Prisma.Prisma__TodoClient<{
        id: number;
        title: string;
        description: string;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        title: string;
        description: string;
        createdAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: number;
        title: string;
        description: string;
        createdAt: Date;
    }>;
    update(id: string, dto: UpdateTodoDto): Promise<{
        id: number;
        title: string;
        description: string;
        createdAt: Date;
    }>;
    remove(id: string): Promise<{
        id: number;
        title: string;
        description: string;
        createdAt: Date;
    }>;
}
