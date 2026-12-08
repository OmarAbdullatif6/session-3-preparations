import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseFilters,
  UseGuards,
  UseInterceptors,
  ValidationPipe,
} from '@nestjs/common';
import { AppService } from './app.service';
import { CreateItemDto } from './dto/create-item.dto';
import { HttpExceptionFilter } from './filters/http-exception.filter';
import { AuthGuard } from './guards/auth.guard';
import { TransformInterceptor } from './interceptors/tranform.interceptor';
import { PositiveIntPipe } from './pipes/positive-int.pipe';

@Controller()
@UseGuards(AuthGuard)
@UseInterceptors(TransformInterceptor)
@UseFilters(HttpExceptionFilter)
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    console.log('Telescope');
    return this.appService.getHello();
  }
  @Get('items/:id')
  getItemById(@Param('id', ParseIntPipe, PositiveIntPipe) id: number) {
    console.log('Telescope');
    return {
      id,
      message: 'Valid positive integer ID received',
    };
  }

  @Post('items')
  createItem(
    @Body(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    )
    body: CreateItemDto,
  ) {
    console.log('Telescope');
    return {
      created: body,
    };
  }

  @Get('error')
  triggerError() {
    console.log('Telescope');
    throw new BadRequestException('Triggered test exception');
  }
}
