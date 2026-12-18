import { Field, Float, InputType, Int } from '@nestjs/graphql';
import { AddrType } from '@prisma/client';
import { IsOptional } from 'class-validator';

@InputType()
export class EditProfileInput {
    @IsOptional()
    @Field({ nullable: true })
    first_name?: string;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    last_name_id?: number;

    @IsOptional()
    @Field({ nullable: true })
    email?: string;

    @IsOptional()
    @Field({ nullable: true })
    mobile?: string;

    @IsOptional()
    @Field({ nullable: true })
    password?: string;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    relation_id?: number;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    head_id?: number;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    sub_community_id?: number;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    local_community_id?: number;

    @IsOptional()
    @Field({ nullable: true })
    father_name?: string;

    @IsOptional()
    @Field({ nullable: true })
    mother_name?: string;

    @IsOptional()
    @Field({ nullable: true })
    status?: boolean;

    @IsOptional()
    @Field({ nullable: true })
    gender?: boolean;

    @IsOptional()
    @Field({ nullable: true })
    phone?: string;

    @IsOptional()
    @Field({ nullable: true })
    profile_pic?: string;

    @IsOptional()
    @Field({ nullable: true })
    region?: string;

    @IsOptional()
    @Field({ nullable: true })
    is_expired?: boolean;

    @IsOptional()
    @Field({ nullable: true })
    expire_date?: Date;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    education_id?: number;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    occupation_id?: number;

    @IsOptional()
    @Field({ nullable: true })
    deleted?: boolean;

    @IsOptional()
    @Field({ nullable: true })
    login_status?: boolean;

    @IsOptional()
    @Field(() => Float, { nullable: true })
    profile_percent?: number;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    city_id?: number;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    states_id?: number;

    @IsOptional()
    @Field(() => AddrType, { nullable: true })
    addr_type?: AddrType;

    @IsOptional()
    @Field({ nullable: true })
    address?: string;

    @IsOptional()
    @Field({ nullable: true })
    area?: string;

    @IsOptional()
    @Field({ nullable: true })
    pincode?: string;

    @IsOptional()
    @Field({ nullable: true })
    local_address?: string;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    mosaad_id?: number;

    @IsOptional()
    @Field({ nullable: true })
    is_donor?: boolean;

    @IsOptional()
    @Field({ nullable: true })
    matrimony?: boolean;

    @IsOptional()
    @Field({ nullable: true })
    birth_date?: Date;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    native_place_id?: number;

    @IsOptional()
    @Field({ nullable: true })
    blood_group?: string;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    current_activity_id?: number;

    @IsOptional()
    @Field({ nullable: true })
    marital_status?: string;

    @IsOptional()
    @Field({ nullable: true })
    marriage_date?: Date;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    gotra_id?: number;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    business_category_id?: number;

    @IsOptional()
    @Field({ nullable: true })
    business_address?: string;

    @IsOptional()
    @Field({ nullable: true })
    business_logo?: string;

    @IsOptional()
    @Field({ nullable: true })
    company_name?: string;

    @IsOptional()
    @Field({ nullable: true })
    website?: string;

    @IsOptional()
    @Field({ nullable: true })
    work_details?: string;

    @IsOptional()
    @Field({ nullable: true })
    hobby?: string;

    @IsOptional()
    @Field({ nullable: true })
    birth_time?: Date;

    @IsOptional()
    @Field(() => Int, { nullable: true })
    birth_place_id?: number;

    @IsOptional()
    @Field({ nullable: true })
    about_me?: string;

    @IsOptional()
    @Field(() => Float, { nullable: true })
    weight?: number;

    @IsOptional()
    @Field(() => Float, { nullable: true })
    height?: number;

    @IsOptional()
    @Field({ nullable: true })
    is_spect?: boolean;

    @IsOptional()
    @Field({ nullable: true })
    is_mangal?: boolean;

    @IsOptional()
    @Field({ nullable: true })
    is_shani?: boolean;

    @IsOptional()
    @Field({ nullable: true })
    facebook_profile?: string;

    @IsOptional()
    @Field({ nullable: true })
    expectation?: string;
}
