import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    console.log('In the app service!!!');
    throw new Error('Dummy error');
    return 'Hello World!';
  }
}
