export type UserRole = 'USER' | 'ADMIN';
export type BookingStatus = 'confirmed' | 'cancelled';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface EventItem {
  id: string;
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  dateTime: string;
  ticketPrice: number;
  discountPercentage: number;
  discountedPrice: number;
  seatsAvailable: number;
  createdAt: string;
  updatedAt: string;
}

export interface BookingSummary {
  id: string;
  userId: string;
  eventId: string;
  tickets: number;
  unitPrice: number;
  discountPercentage: number;
  discountedUnitPrice: number;
  totalPrice: number;
  status: BookingStatus;
  bookedAt: string;
  cancelledAt: string | null;
}

export interface BookingWithEvent extends BookingSummary {
  event: {
    id: string;
    eventCode: string;
    name: string;
    venue: string;
    category: string;
    dateTime: string;
    ticketPrice: number;
  };
}

export interface BookingMutationResponse {
  booking: BookingSummary;
  event: {
    id: string;
    seatsAvailable: number;
  };
}

export interface EventSearchFilters {
  name?: string;
  venue?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
  minPrice?: string;
  maxPrice?: string;
}

export interface CreateEventPayload {
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  dateTime: string;
  ticketPrice: number;
  discountPercentage?: number;
  seatsAvailable: number;
}

export interface UpdateEventPayload {
  eventCode?: string;
  name?: string;
  venue?: string;
  category?: string;
  dateTime?: string;
  ticketPrice?: number;
  discountPercentage?: number;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details: Array<{ field?: string; message: string }>;

  constructor(
    status: number,
    code: string,
    message: string,
    details: Array<{ field?: string; message: string }> = []
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const AUTH_TOKEN_KEY = 'stagepass_auth_token';

const API_BASE_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? '';

export function getStoredToken(): string | null {
  try {
    return window.localStorage.getItem(AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      window.localStorage.setItem(AUTH_TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}

async function apiRequest<T>(
  path: string,
  options: RequestInit & { token?: string | null } = {}
): Promise<T> {
  const { token, headers, ...fetchOptions } = options;
  const authToken = token !== undefined ? token : getStoredToken();

  const requestHeaders = new Headers(headers);
  if (fetchOptions.body && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json');
  }
  if (authToken) {
    requestHeaders.set('Authorization', `Bearer ${authToken}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...fetchOptions,
    headers: requestHeaders,
  });

  const text = await response.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const errPayload = (
      data as {
        error?: {
          code?: string;
          message?: string;
          details?: Array<{ field?: string; message: string }>;
        };
      } | null
    )?.error;

    throw new ApiError(
      response.status,
      errPayload?.code ?? 'REQUEST_FAILED',
      errPayload?.message ?? `Request failed with status ${response.status}.`,
      errPayload?.details ?? []
    );
  }

  return data as T;
}

export const authApi = {
  register(payload: { name: string; email: string; password: string }) {
    return apiRequest<AuthResponse>('/api/auth/register', {
      method: 'POST',
      token: null,
      body: JSON.stringify(payload),
    });
  },

  login(payload: { email: string; password: string }) {
    return apiRequest<AuthResponse>('/api/auth/login', {
      method: 'POST',
      token: null,
      body: JSON.stringify(payload),
    });
  },

  me(token?: string) {
    return apiRequest<{ user: User }>('/api/auth/me', {
      method: 'GET',
      token,
    });
  },
};

export const eventsApi = {
  list(includePast = false) {
    const query = includePast ? '?includePast=true' : '';
    return apiRequest<{ events: EventItem[] }>(`/api/events${query}`, {
      method: 'GET',
    });
  },

  search(filters: EventSearchFilters) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value.trim() !== '') {
        params.set(key, value.trim());
      }
    }
    const qs = params.toString();
    return apiRequest<{ events: EventItem[] }>(
      `/api/events/search${qs ? `?${qs}` : ''}`,
      { method: 'GET' }
    );
  },

  create(payload: CreateEventPayload) {
    return apiRequest<{ event: EventItem }>('/api/events', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  update(eventId: string, payload: UpdateEventPayload) {
    return apiRequest<{ event: EventItem }>(`/api/events/${eventId}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  remove(eventId: string) {
    return apiRequest<{ message: string }>(`/api/events/${eventId}`, {
      method: 'DELETE',
    });
  },

  addSeats(eventId: string, seats: number) {
    return apiRequest<{ event: EventItem }>(`/api/events/${eventId}/add-seats`, {
      method: 'POST',
      body: JSON.stringify({ seats }),
    });
  },
};

export const bookingsApi = {
  book(eventId: string, tickets: number) {
    return apiRequest<BookingMutationResponse>(`/api/events/${eventId}/book`, {
      method: 'POST',
      body: JSON.stringify({ tickets }),
    });
  },

  listMine() {
    return apiRequest<{ bookings: BookingWithEvent[] }>('/api/bookings/me', {
      method: 'GET',
    });
  },

  cancel(bookingId: string) {
    return apiRequest<BookingMutationResponse>(
      `/api/bookings/${bookingId}/cancel`,
      { method: 'POST' }
    );
  },
};
