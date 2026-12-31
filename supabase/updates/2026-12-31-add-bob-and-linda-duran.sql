-- Adds Bob and Linda Duran as a new party.
--
-- Generated from supabase/guest-list.json -- paste into the Supabase SQL editor.

insert into parties (id) values
  ('be243b7c-6736-4e32-8142-38456b5490c6');

insert into guests (id, party_id, full_name) values
  ('c83172c7-7ae6-4810-ac03-65cf78b93e10', 'be243b7c-6736-4e32-8142-38456b5490c6', 'Bob Duran'),
  ('a9438212-727d-4bbb-8fc4-4c47c377dc63', 'be243b7c-6736-4e32-8142-38456b5490c6', 'Linda Duran');
