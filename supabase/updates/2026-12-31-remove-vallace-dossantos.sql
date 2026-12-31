-- Removes Tasha & Chris Vallace and Sabrina & Joseph DosSantos from the
-- guest list for now. Deletes their guests (cascades to any rsvps /
-- pre_rsvp_responses rows) and the now-empty parties.
--
-- Paste into the Supabase SQL editor.

delete from parties where id in (
  '4881c8d5-8c44-47af-957b-212d4c8b65d2', -- Tasha & Chris Vallace
  'a112358b-8a37-4c52-9758-c58866699298'  -- Sabrina & Joseph DosSantos
);
