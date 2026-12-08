import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class EventsService {
    constructor(private readonly prisma: PrismaService) { }

    async getEvents(userId: number, eventDate?: string, page?: number) {
        if (eventDate && Number.isNaN(Date.parse(eventDate))) {
            throw new BadRequestException('event_date must be a valid date');
        }
        if (page !== undefined && (!Number.isInteger(page) || page < 1)) {
            throw new BadRequestException('page must be a positive integer');
        }

        const events = await this.prisma.userEvent.findMany({
            where: {
                user_id: userId,
                event: {
                    status: 1,
                    ...(eventDate ? { event_date: { gte: new Date(eventDate) } } : {}),
                },
            },
            orderBy: { event: { event_date: 'asc' } },
            ...(page === undefined ? {} : { skip: (page - 1) * 25, take: 25 }),
            distinct: ['event_id'],
            include: {
                event: {
                    include: {
                        media: true,
                    },
                },
                createdBy: { select: { profile_pic: true } },
            },
        });

        const publicUrl = process.env.PUBLIC_URL?.replace(/\/$/, '') ?? '';
        return events.map(({ event, createdBy }) => ({
            id: event.id,
            title: event.title,
            description: event.description,
            location: event.location,
            profile_pic: createdBy?.profile_pic ?? null,
            event_date: event.event_date.toISOString().slice(0, 10),
            lat: event.lat,
            lng: event.lng,
            created_dt: event.created_dt,
            youtube_url: event.media
                .filter((media) => media.type === 'YOUTUBE')
                .map((media) => media.url),
            images: event.media
                .filter((media) => media.type === 'IMAGE')
                .map((media) => `${publicUrl}/uploads/events/${media.url}`),
        }));
    }
}
