import type { Request, Response } from 'express';
import type {
  AddSeatsInput,
  CreateEventInput,
  SearchEventsQuery,
  UpdateEventInput,
} from './events.schema.js';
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

  update = async (req: Request, res: Response): Promise<void> => {
    const { id } = res.locals.validatedParams as { id: string };
    const event = await this.eventsService.updateEvent(
      id,
      req.body as UpdateEventInput
    );
    res.status(200).json({ event });
  };

  remove = async (_req: Request, res: Response): Promise<void> => {
    const { id } = res.locals.validatedParams as { id: string };
    await this.eventsService.deleteEvent(id);
    res.status(200).json({ message: 'Event deleted successfully.' });
  };

  addSeats = async (req: Request, res: Response): Promise<void> => {
    const { id } = res.locals.validatedParams as { id: string };
    const { seats } = req.body as AddSeatsInput;
    const event = await this.eventsService.addSeats(id, seats);
    res.status(200).json({ event });
  };
}
