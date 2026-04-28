import { Injectable } from '@nestjs/common';

@Injectable()
export class BlogService {

  getAll() {
    return "get all from service";
  }

  getOne() {
    return "get single from service";
  }

  create() {
    return "post from service";
  }

  update() {
    return "put from service";
  }

  delete() {
    return "delete from service";
  }

}