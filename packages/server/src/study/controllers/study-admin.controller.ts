import { Controller, ValidationPipe, UsePipes, BadRequestException, Post } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { ValidationError } from "class-validator";
import { StudyService } from "../study.service";
import { FeatureFlag } from "src/feature-flag/feature-flag.decorator";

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
  async create() {}
}
