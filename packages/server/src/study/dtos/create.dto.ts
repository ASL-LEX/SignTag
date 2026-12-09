import { Field, InputType, OmitType, ID } from '@nestjs/graphql';
import { Study, TagSchema, StudyConfig } from '../study.model';
import { IsString, IsUUID, IsNumber, IsBoolean, IsOptional, ValidateNested, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { JsonSchema, Layout } from '@jsonforms/core';

@InputType()
class TagSchemaInput extends OmitType(TagSchema, [] as const, InputType) {}

@InputType()
class StudyConfigInput extends OmitType(StudyConfig, [] as const, InputType) {}

@InputType()
export class StudyCreate extends OmitType(Study, ['_id', 'project', 'tagSchema', 'studyConfig', 'organization'] as const, InputType) {
  @Field(() => ID)
  project!: string;

  @Field()
  tagSchema!: TagSchemaInput;

  @Field({ nullable: true })
  studyConfig?: StudyConfigInput;
}


export class StudyConfigInputV2 implements StudyConfig {
  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, description: 'Disable allowing a user to label their own entried' })
  disableSameUserEntryTagging?: boolean | undefined;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, description: 'If selected, tags are presented by entry ID order' })
  sortByEntryID?: boolean | undefined;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, description: 'If selected, the button for clearing inputs is disabled' })
  disableClear?: boolean | undefined;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ required: false, description: 'If selected, the cue which produced the given entry will be shown' })
  showPriorCue?: boolean | undefined;
}

export class TagSchemaInputV2 implements TagSchema {
  @IsObject()
  @ApiProperty({ description: 'The JSON Schema representation of the study form' })
  dataSchema!: JsonSchema;

  @IsObject()
  @ApiProperty({ description: 'The JSON forms representation of the study form UI' })
  uiSchema!: Layout;
}

export class StudyCreateV2 implements Omit<Study, '_id' | 'project' | 'tagSchema' | 'studyConfig' | 'organization'> {
  @IsUUID()
  @ApiProperty({ description: 'ID of the project this study  will be under' })
  project!: string;

  @IsString()
  @ApiProperty({ description: 'Name of the study' })
  name!: string;

  @IsString()
  @ApiProperty({ description: 'Description of the study' })
  description!: string;

  @IsString()
  @ApiProperty({ description: 'Instructions for participants of the study' })
  instructions!: string;

  @IsNumber()
  @ApiProperty({ description: 'Number of tags each entry should have' })
  tagsPerEntry!: number;

  @ValidateNested()
  @ApiProperty({ description: 'Additional configuration for the study' })
  studyConfig!: StudyConfigInputV2;

  @ValidateNested()
  @ApiProperty({ description: 'JSON Forms ui/data representation of the study form' })
  tagSchema!: TagSchemaInputV2;
}
