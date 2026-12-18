import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class MemberActionResponse {
    @Field()
    success: boolean;

    @Field()
    message: string;

    @Field(() => Int, { nullable: true })
    user_id?: number;
}
