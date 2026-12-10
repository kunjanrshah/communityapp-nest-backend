import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { GraphQLUpload } from 'graphql-upload';
import { UploadsService } from './uploads.service';
import { UploadModel } from './model/uploads.model';
import { AdminFileModel } from './model/admin-file.model';
import { ProfileImageUploadModel } from './model/profile-image-upload.model';
import { FileUpload } from './types/file-upload.interface';

@Resolver(() => UploadModel)
export class UploadsResolver {
  constructor(private readonly uploadsService: UploadsService) { }

  @Mutation(() => UploadModel)
  async uploadFile(
    @Args({ name: 'file', type: () => GraphQLUpload }) file: FileUpload,
    @Args('user_id', { type: () => Int }) user_id: number,
  ): Promise<UploadModel> {
    return this.uploadsService.uploadFile(file, user_id);
  }

  @Mutation(() => ProfileImageUploadModel)
  async uploadProfileImage(
    @Args({ name: 'uploaded_file', type: () => GraphQLUpload }) uploaded_file: FileUpload,
    @Args('id', { type: () => Int }) id: number,
  ): Promise<ProfileImageUploadModel> {
    return this.uploadsService.uploadProfileImage(uploaded_file, id);
  }

  @Mutation(() => AdminFileModel)
  async uploadAdminFile(
    @Args({ name: 'uploaded_file', type: () => GraphQLUpload }) uploaded_file: FileUpload,
    @Args('id', { type: () => Int }) id: number,
    @Args('filename', { type: () => String }) filename: string,
  ): Promise<AdminFileModel> {
    return this.uploadsService.uploadAdminFile(uploaded_file, id, filename);
  }

  @Query(() => [UploadModel])
  async getUserFiles(@Args('user_id', { type: () => Int }) user_id: number) {
    return this.uploadsService.getFilesByUser(user_id);
  }

  @Query(() => [AdminFileModel])
  async getFiles(@Args('id', { type: () => Int }) id: number) {
    return this.uploadsService.getFiles(id);
  }

  @Mutation(() => UploadModel)
  async deleteUserFile(
    @Args('id', { type: () => Int }) id: number,
    @Args('user_id', { type: () => Int }) user_id: number,
  ) {
    return this.uploadsService.deleteFile(id, user_id);
  }
}
