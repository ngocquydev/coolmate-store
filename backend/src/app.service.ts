import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getActionAPI(): string {
    return 'API đang hoạt động';
  }
}
