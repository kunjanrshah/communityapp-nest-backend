import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class ProfileImageUploadDataModel {
    @Field(() => Int)
    user_id: number;

    @Field()
    profile: string;
}

@ObjectType()
export class ProfileImageUploadModel {
    @Field()
    success: string;

    @Field()
    message: string;

    @Field(() => ProfileImageUploadDataModel)
    data: ProfileImageUploadDataModel;
}
