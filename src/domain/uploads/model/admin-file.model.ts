import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class AdminFileModel {
    @Field(() => Int)
    id: number;

    @Field(() => Int)
    user_id: number;

    @Field()
    name: string;

    @Field({ nullable: true })
    filename: string | null;

    @Field()
    file_url: string;

    @Field()
    created_at: Date;

    @Field()
    first_name: string;

    @Field({ nullable: true })
    last_name: string | null;
}
