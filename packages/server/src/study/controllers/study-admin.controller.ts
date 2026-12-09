import { Controller, ValidationPipe, UsePipes, BadRequestException, Post, Body } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { ValidationError } from "class-validator";
import { StudyService } from "../study.service";
import { FeatureFlag } from "src/feature-flag/feature-flag.decorator";
import { StudyCreateV2 } from "../dtos/create.dto";
import { Study } from "../study.model";

@Controller('api/v1/admin/studies')
@ApiTags('Studies (Admin)')
@UsePipes(
  new ValidationPipe({
    exceptionFactory: (validationErrors: ValidationError[] = []) => {
      console.error(JSON.stringify(validationErrors));
      return new BadRequestException(validationErrors);
    },
    transform: true,
    whitelist: true
  })
)
export class AdminStudyController {
  constructor(private readonly studyService: StudyService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new study' })
  @FeatureFlag('SIGNTAG_ADMIN_STUDY_ENDPOINT')
  async create(@Body() newStudy: StudyCreateV2): Promise<Study> {
    // TODO: Check permissions

    // TODO: Get organization ID from auth guard
    return this.studyService.create(newStudy, '6a832a3d17d5333f9f601db3');
  }
}
