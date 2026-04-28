import { Controller, Get, Post, Put, Delete, Param } from '@nestjs/common';
import { BlogService } from './blog.service';

@Controller('blog')
export class BlogController {

  constructor(private readonly blogService: BlogService) {}

  // GET /blog
  @Get()
  getAll() {
    return "GET /blog      " + this.blogService.getAll();
  }

  // GET /blog/1
  @Get(':id')
  getOne(@Param('id') id: string) {
    return `GET /blog/${id}      ` + this.blogService.getOne();
  }

  // POST /blog
  @Post()
  create() {
    return "POST /blog      " + this.blogService.create();
  }

  // PUT /blog/1
  @Put(':id')
  update(@Param('id') id: string) {
    return `PUT /blog/${id}      ` + this.blogService.update();
  }

  // DELETE /blog/1
  @Delete(':id')
  delete(@Param('id') id: string) {
    return `DELETE /blog/${id}      ` + this.blogService.delete();
  }

}