import { BlogService } from './blog.service';
export declare class BlogController {
    private readonly blogService;
    constructor(blogService: BlogService);
    getAll(): string;
    getOne(id: string): string;
    create(): string;
    update(id: string): string;
    delete(id: string): string;
}
