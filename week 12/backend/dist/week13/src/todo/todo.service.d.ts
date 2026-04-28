import { PrismaService } from '../prisma/prisma.service';
export declare class TodoService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: any): import("@prisma/client").Prisma.Prisma__TodoClient<{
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
    findOne(id: number): Promise<{
        id: number;
        title: string;
        description: string;
        createdAt: Date;
    }>;
    update(id: number, dto: any): Promise<{
        id: number;
        title: string;
        description: string;
        createdAt: Date;
    }>;
    remove(id: number): Promise<{
        id: number;
        title: string;
        description: string;
        createdAt: Date;
    }>;
}
