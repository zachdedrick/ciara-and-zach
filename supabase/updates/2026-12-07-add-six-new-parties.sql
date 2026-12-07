-- Adds 6 new parties / 8 new guests to the guest list:
--   Bróna & Seamus Daly
--   Eileen O'Mahony & Michael Sparrow
--   Catríona Murphy & Adrien Swann
--   Dara Dunne & Anthony Farren
--   Olivia Fleming (solo)
--   Mairead Clarke (solo)
--
-- Generated from supabase/guest-list.json -- paste into the Supabase SQL editor.

insert into parties (id) values
  ('fdd83b92-5c56-4a69-b44a-94dbcc43d53b'),
  ('670a985e-da7f-4444-999c-e419ce0bf0a9'),
  ('fee05a02-2c28-4895-8fd6-c0a64ef02941'),
  ('6667e6c6-4a31-47bb-9a14-e25155ed24be'),
  ('6fe84098-783f-49c4-89e4-8374d79134a0'),
  ('df323f6e-e232-41d4-8b63-f6a3903df759');

insert into guests (id, party_id, full_name) values
  ('9868a91c-169f-4bb0-8fea-8afdd74171d7', 'fdd83b92-5c56-4a69-b44a-94dbcc43d53b', 'Bróna Daly'),
  ('6724470f-d4ed-4940-996b-6a71e0556f8f', 'fdd83b92-5c56-4a69-b44a-94dbcc43d53b', 'Seamus Daly'),
  ('766b7ac4-37a6-488d-a389-53afbe63f583', '670a985e-da7f-4444-999c-e419ce0bf0a9', 'Eileen O''Mahony'),
  ('b2f975d8-1acc-4b59-bd73-4165a193bc07', '670a985e-da7f-4444-999c-e419ce0bf0a9', 'Michael Sparrow'),
  ('50eeeaec-42c5-49c9-bdc1-db9e9f2a6bba', 'fee05a02-2c28-4895-8fd6-c0a64ef02941', 'Catríona Murphy'),
  ('bef85794-f23c-4421-aade-065c13890436', 'fee05a02-2c28-4895-8fd6-c0a64ef02941', 'Adrien Swann'),
  ('fad83d4a-d3de-4cbc-9452-e4b761033ae4', '6667e6c6-4a31-47bb-9a14-e25155ed24be', 'Dara Dunne'),
  ('e3b0d129-7022-47f6-b30d-c430c6567952', '6667e6c6-4a31-47bb-9a14-e25155ed24be', 'Anthony Farren'),
  ('38307e75-9897-4b3c-a53e-d6cfe92c4c76', '6fe84098-783f-49c4-89e4-8374d79134a0', 'Olivia Fleming'),
  ('db926bd9-df22-4ce3-bae4-330968ef710f', 'df323f6e-e232-41d4-8b63-f6a3903df759', 'Mairead Clarke');
