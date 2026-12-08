import { Args, Context, Int, Query, Resolver } from '@nestjs/graphql';
import { EventModel } from './event.model';
import { EventsService } from './events.service';

@Resolver(() => EventModel)
export class EventsResolver {
    constructor(private readonly eventsService: EventsService) { }

    @Query(() => [EventModel])
    getEvents(
        @Context() context: { req: { user: { userId: number } } },
        @Args('event_date', { type: () => String, nullable: true }) eventDate?: string,
        @Args('page', { type: () => Int, nullable: true }) page?: number,
    ) {
        return this.eventsService.getEvents(context.req.user.userId, eventDate, page);
    }
}
