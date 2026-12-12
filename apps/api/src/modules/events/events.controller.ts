import type { Request, Response } from 'express';
import type { CreateEventInput, SearchEventsQuery } from './events.schema.js';
import type { EventsService } from './events.service.js';

export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  create = async (req: Request, res: Response): Promise<void> => {
    const event = await this.eventsService.createEvent(
      req.body as CreateEventInput
    );
    res.status(201).json({ event });
  };

  list = async (req: Request, res: Response): Promise<void> => {
    const requestedIncludePast = req.query.includePast === 'true';
    const includePast = requestedIncludePast && req.user?.role === 'ADMIN';
    const events = await this.eventsService.listEvents({ includePast });
    res.status(200).json({ events });
  };

  search = async (_req: Request, res: Response): Promise<void> => {
    const query = res.locals.validatedQuery as SearchEventsQuery;
    const events = await this.eventsService.searchEvents(query);
    res.status(200).json({ events });
  };
}
