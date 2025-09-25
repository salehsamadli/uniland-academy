import { Controller, Get, Post, UseGuards, Request, Param, Body } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ExamsService } from './exams.service';

@ApiTags('Exams')
@Controller('exams')
export class ExamsController {
  constructor(private examsService: ExamsService) {}

  @Get()
  @ApiOperation({ summary: 'Get available exams' })
  async getExams() {
    return this.examsService.getPublishedExams();
  }

  @Post(':id/start')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Start an exam attempt' })
  async startExam(@Param('id') examId: string, @Request() req) {
    return this.examsService.startExam(examId, req.user.id);
  }

  @Post(':id/submit')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Submit exam answers' })
  async submitExam(@Param('id') examId: string, @Body() answers: any, @Request() req) {
    return this.examsService.submitExam(examId, req.user.id, answers);
  }
}