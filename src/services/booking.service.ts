// Ejercicio 1.4: Clases

import { Booking, BookingStatus } from '../models/booking.model';
import { CreateBookingDto, UpdateBookingDto } from '../models/booking.dto';

export interface IBookingService {
  getAll(): Booking[];
  getByCode(code: string): Booking | undefined;
  create(data: CreateBookingDto): Booking;
  cancel(code: string): Booking | undefined;
}

export abstract class BaseService<T> {
  private _items: T[] = [];

  protected get items(): T[] {
    return this._items;
  }

  protected set items(value: T[]) {
    this._items = value;
  }

  protected generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }
}

export class BookingService extends BaseService<Booking> implements IBookingService {
  public getAll(): Booking[] {
    return this.items;
  }

  public getByCode(code: string): Booking | undefined {
    return this.items.find(b => b.code === code);
  }

  public create(data: CreateBookingDto): Booking {
    const booking: Booking = {
      ...data,
      id: this.generateId(),
      code: this.generatePNR(),
      createdAt: new Date(),
    };
    this.items = [...this.items, booking];
    return booking;
  }

  public cancel(code: string): Booking | undefined {
    const booking = this.getByCode(code);
    if (!booking) return undefined;
    const updated: Booking = { ...booking, status: 'cancelled' as BookingStatus };
    this.items = this.items.map(b => (b.code === code ? updated : b));
    return updated;
  }

  private generatePNR(): string {
    return Math.random().toString(36).slice(2, 8).toUpperCase();
  }
}
