-- Apply after v2.sql. Preserve existing numeric course identifiers.
begin;
alter table public.credentials drop constraint credentials_course_check;
alter table public.credentials add constraint credentials_course_check check(course between 0 and 29);
commit;
