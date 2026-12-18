import { Field, Float, InputType, Int } from '@nestjs/graphql';
import { AddrType } from '@prisma/client';

@InputType()
export class EditProfileInput {
    @Field({ nullable: true })
    first_name?: string;

    @Field(() => Int, { nullable: true })
    last_name_id?: number;

    @Field({ nullable: true })
    email?: string;

    @Field({ nullable: true })
    mobile?: string;

    @Field({ nullable: true })
    password?: string;

    @Field(() => Int, { nullable: true })
    relation_id?: number;

    @Field(() => Int, { nullable: true })
    head_id?: number;

    @Field(() => Int, { nullable: true })
    sub_community_id?: number;

    @Field(() => Int, { nullable: true })
    local_community_id?: number;

    @Field({ nullable: true })
    father_name?: string;

    @Field({ nullable: true })
    mother_name?: string;

    @Field({ nullable: true })
    status?: boolean;

    @Field({ nullable: true })
    gender?: boolean;

    @Field({ nullable: true })
    phone?: string;

    @Field({ nullable: true })
    profile_pic?: string;

    @Field({ nullable: true })
    region?: string;

    @Field({ nullable: true })
    is_expired?: boolean;

    @Field({ nullable: true })
    expire_date?: Date;

    @Field(() => Int, { nullable: true })
    education_id?: number;

    @Field(() => Int, { nullable: true })
    occupation_id?: number;

    @Field({ nullable: true })
    deleted?: boolean;

    @Field({ nullable: true })
    login_status?: boolean;

    @Field(() => Float, { nullable: true })
    profile_percent?: number;

    @Field(() => Int, { nullable: true })
    city_id?: number;

    @Field(() => Int, { nullable: true })
    states_id?: number;

    @Field(() => AddrType, { nullable: true })
    addr_type?: AddrType;

    @Field({ nullable: true })
    address?: string;

    @Field({ nullable: true })
    area?: string;

    @Field({ nullable: true })
    pincode?: string;

    @Field({ nullable: true })
    local_address?: string;

    @Field(() => Int, { nullable: true })
    mosaad_id?: number;

    @Field({ nullable: true })
    is_donor?: boolean;

    @Field({ nullable: true })
    matrimony?: boolean;

    @Field({ nullable: true })
    birth_date?: Date;

    @Field(() => Int, { nullable: true })
    native_place_id?: number;

    @Field({ nullable: true })
    blood_group?: string;

    @Field(() => Int, { nullable: true })
    current_activity_id?: number;

    @Field({ nullable: true })
    marital_status?: string;

    @Field({ nullable: true })
    marriage_date?: Date;

    @Field(() => Int, { nullable: true })
    gotra_id?: number;

    @Field(() => Int, { nullable: true })
    business_category_id?: number;

    @Field({ nullable: true })
    business_address?: string;

    @Field({ nullable: true })
    business_logo?: string;

    @Field({ nullable: true })
    company_name?: string;

    @Field({ nullable: true })
    website?: string;

    @Field({ nullable: true })
    work_details?: string;

    @Field({ nullable: true })
    hobby?: string;

    @Field({ nullable: true })
    birth_time?: Date;

    @Field(() => Int, { nullable: true })
    birth_place_id?: number;

    @Field({ nullable: true })
    about_me?: string;

    @Field(() => Float, { nullable: true })
    weight?: number;

    @Field(() => Float, { nullable: true })
    height?: number;

    @Field({ nullable: true })
    is_spect?: boolean;

    @Field({ nullable: true })
    is_mangal?: boolean;

    @Field({ nullable: true })
    is_shani?: boolean;

    @Field({ nullable: true })
    facebook_profile?: string;

    @Field({ nullable: true })
    expectation?: string;
}
