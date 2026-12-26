import { Injectable } from '@nestjs/common';
import { IsIn, IsString, MaxLength, MinLength } from 'class-validator';
import { PrismaService } from '@/prisma/prisma.service';

export class CreateReportDto {
  @IsString()
  @IsIn(['BUG', 'CONTENT', 'FEATURE', 'OTHER'])
  category!: string;

  @IsString()
  @MinLength(3)
  @MaxLength(2000)
  description!: string;

  @IsString()
  @MaxLength(2048)
  page_url!: string;
}

export class UpdateReportStatusDto {
  @IsString()
  @IsIn(['OPEN', 'IN_PROGRESS', 'RESOLVED'])
  status!: string;
}

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateReportDto) {
    return this.prisma.reports.create({
      data: {
        category: dto.category,
        description: dto.description.trim(),
        page_url: dto.page_url,
      },
    });
  }

  findAll() {
    return this.prisma.reports.findMany({
      orderBy: { created_at: 'desc' },
      take: 500,
    });
  }

  updateStatus(id: string, status: string) {
    return this.prisma.reports.update({
      where: { id },
      data: { status, updated_at: new Date() },
    });
  }

  remove(id: string) {
    return this.prisma.reports.delete({ where: { id } });
  }
}
