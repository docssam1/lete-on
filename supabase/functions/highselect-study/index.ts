import { createClient } from 'npm:@supabase/supabase-js@2.95.3';
import pack from './study-private.json' with {type:'json'};
import { createStudyHandler } from './handler.mjs';

const base = (Deno.env.get('SUPABASE_URL') || '').replace(/\/$/, '');
const configured = Deno.env.get('SUPABASE_SECRET_KEYS');
const named = configured ? JSON.parse(configured) : {};
const secret = named.default || Deno.env.get('SUPABASE_SECRET_KEY') || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const db = createClient(base, secret, {auth:{persistSession:false,autoRefreshToken:false}});

Deno.serve(createStudyHandler({
  db, pack,
  readExamAPI(query, authorization) {
    return fetch(base + '/functions/v1/highselect-exams?' + new URLSearchParams(query), {
      headers:{authorization,apikey:'sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I'}, redirect:'error', signal:AbortSignal.timeout(7000),
    });
  },
}));
