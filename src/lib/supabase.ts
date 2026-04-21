import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Only create the real client if credentials are present.
// Otherwise expose a stub so the rest of the app can call methods safely.
type StubClient = Pick<SupabaseClient, 'auth' | 'from'>;

function createStub(): StubClient {
  const noop = async () => ({ data: null, error: null });
  return {
    auth: {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      getSession: (async () => ({ data: { session: null }, error: null })) as any,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onAuthStateChange: ((_cb: unknown) => ({
        data: { subscription: { unsubscribe: () => {} } },
      })) as any,
    } as SupabaseClient['auth'],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    from: (() => ({
      select: () => ({ eq: noop, data: null, error: null }),
      upsert: noop,
      insert: noop,
      update: noop,
      delete: noop,
    })) as any,
  };
}

export const supabase: SupabaseClient = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  : (createStub() as any);
