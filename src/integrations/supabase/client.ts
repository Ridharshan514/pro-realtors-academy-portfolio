/**
 * Portfolio Demo Backend Adapter
 *
 * In production, the application connects to a managed PostgreSQL database and
 * serverless Edge Function via `@supabase/supabase-js` to read/decrement webinar
 * seat counts and forward validated registrations to Make.com webhooks.
 *
 * In this public portfolio repository, live credentials, production endpoints,
 * and database migrations are intentionally excluded. This local adapter mirrors
 * the client contract using `localStorage` so reviewers can run the app and test
 * all webinar validation and seat-counter flows safely offline.
 */

const STORAGE_KEY = "pra_portfolio_demo_seats";

const DEFAULT_SEATS: Record<string, number> = {
  free_session: 42,
  webinars1: 38,
  webinars2: 112,
};

function readSeats(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SEATS };
    return { ...DEFAULT_SEATS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SEATS };
  }
}

function writeSeats(seats: Record<string, number>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seats));
  } catch {
    // Ignore storage errors in restricted browser environments.
  }
}

export const supabase = {
  from(_table: "seats") {
    return {
      select(_columns: string) {
        return {
          eq(_column: string, seatId: string) {
            return {
              async maybeSingle() {
                const seats = readSeats();
                const remaining = seats[seatId] ?? 50;
                return { data: { remaining }, error: null };
              },
            };
          },
        };
      },
    };
  },

  functions: {
    async invoke(functionName: string, options?: { body?: Record<string, unknown> }) {
      if (functionName !== "submit-registration") {
        return { data: null, error: new Error(`Unknown demo function: ${functionName}`) };
      }

      const body = options?.body ?? {};
      const email = String(body.email ?? "").trim();
      const firstName = String(body.firstName ?? "").trim();
      const lastName = String(body.lastName ?? "").trim();

      if (!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { data: null, error: new Error("Validation failed in demo adapter") };
      }

      // Simulate brief network latency for realistic UI feedback.
      await new Promise((resolve) => setTimeout(resolve, 350));
      return { data: { ok: true, demo: true }, error: null };
    },
  },

  async rpc(fnName: string, params: { seat_id: string }) {
    if (fnName !== "decrement_seats") {
      return { data: null, error: new Error(`Unknown demo RPC: ${fnName}`) };
    }

    const seats = readSeats();
    const current = seats[params.seat_id] ?? 50;
    const next = Math.max(0, current - 1);
    seats[params.seat_id] = next;
    writeSeats(seats);
    return { data: next, error: null };
  },
};
