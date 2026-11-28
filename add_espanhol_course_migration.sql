-- Migration: Add ESPANHOL to registrations course_type check constraint
-- Run this in the Supabase SQL Editor

BEGIN;

ALTER TABLE registrations
  DROP CONSTRAINT IF EXISTS registrations_course_type_check;

ALTER TABLE registrations
  ADD CONSTRAINT registrations_course_type_check
  CHECK (course_type IN ('PAM', 'LIBRAS', 'ESPANHOL'));

COMMIT;
