import { Field, Float, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class EventModel {
    @Field(() => Int)
    id: number;

    @Field()
    title: string;

    @Field({ nullable: true })
    description: string | null;

    @Field({ nullable: true })
    location: string | null;

    @Field({ nullable: true })
    profile_pic: string | null;

    @Field()
    event_date: string;

    @Field(() => Float, { nullable: true })
    lat: number | null;

    @Field(() => Float, { nullable: true })
    lng: number | null;

    @Field(() => Int)
    created_dt: number;

    @Field(() => [String])
    youtube_url: string[];

    @Field(() => [String])
    images: string[];
}
