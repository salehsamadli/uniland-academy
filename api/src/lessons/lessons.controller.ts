import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { LessonsService } from './lessons.service';

@ApiTags('Lessons')
@Controller('lessons')
export class LessonsController {
  constructor(private lessonsService: LessonsService) {}

  @Get()
  @ApiOperation({ summary: 'Get published lessons' })
  async getPublishedLessons(@Query('page') page = '1', @Query('limit') limit = '10') {
    return this.lessonsService.getPublishedLessons(parseInt(page), parseInt(limit));
  }
}