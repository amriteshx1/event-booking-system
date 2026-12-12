import type { Request, Response } from 'express';
import { AppError } from '../../errors/app-error.js';
import type { BookEventInput } from './bookings.schema.js';
import type { BookingsService } from './bookings.service.js';

export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  book = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw AppError.unauthorized();
    }
    const { id } = res.locals.validatedParams as { id: string };
    const { tickets } = req.body as BookEventInput;
    const result = await this.bookingsService.bookEvent(
      req.user.id,
      id,
      tickets
    );
    res.status(201).json(result);
  };

  listMine = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw AppError.unauthorized();
    }
    const bookings = await this.bookingsService.getUserBookings(req.user.id);
    res.status(200).json({ bookings });
  };

  cancel = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw AppError.unauthorized();
    }
    const { id } = res.locals.validatedParams as { id: string };
    const result = await this.bookingsService.cancelBooking(req.user.id, id);
    res.status(200).json(result);
  };
}
