import {
  IsBoolean,
  IsNotEmpty,
  IsUrl,
  IsOptional,
  IsString,
} from 'class-validator';

export class ExtractMetadataDto {
  @IsNotEmpty()
  @IsUrl()
  url!: string;

  @IsOptional()
  @IsString()
  scraperCode?: string;

  @IsOptional()
  @IsBoolean()
  debugBrowser?: boolean;

  @IsOptional()
  @IsBoolean()
  keepBrowserOpen?: boolean;

  @IsOptional()
  @IsBoolean()
  noProxy?: boolean;
}
