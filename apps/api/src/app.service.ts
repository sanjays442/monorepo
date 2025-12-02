import { Injectable } from '@nestjs/common';
import { nowISO, ApiResponse } from '@shared';

@Injectable()
export class AppService {
  getHello(): ApiResponse<{ message: string }> {
    return {
      data: { message: 'Hello from NestJS!' },
      timestamp: nowISO()
    };
  }
}
