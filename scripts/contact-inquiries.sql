-- Give /contact inquiries their own alert email.
-- Paste into the Supabase SQL editor of the project in lib/site.ts, AFTER
-- lead-email-alerts.sql, and after lead-canary.sql if you apply that (or
-- re-apply this after it). Idempotent.
--
-- OPTIONAL. THE FORM WORKS WITHOUT IT. Nothing here changes what the browser
-- may write, so the /contact form, verify-leads-backend.mjs and the canary all
-- behave the same whether or not this has run.
--
-- WHAT IT FIXES. The /contact form (components/ContactForm.tsx, 2026-11-30)
-- writes to public.leads: the same queue, through the same column-scoped anon
-- grant, so an inquiry gets the RLS posture, the duplicate marker, the SLA
-- clock and the arrival email the free check already has. Its rows are marked
-- by `source` (CONTACT_SOURCE_PREFIX in lib/site.ts):
--
--   contact:audit | contact:call | contact:question   [ :<campaign code> ]
--
-- Without this file notify_new_lead() mails every inquiry as
--   "New free check: Bluequarry Growth (Not asked (contact form))"
-- with a body promising a report in 1-2 business days. The "Does:" and
-- "Source:" lines say what it really is, but the subject is wrong, and a wrong
-- subject is how an inquiry gets a teaser run instead of a reply. With it, an
-- inquiry arrives as
--   "New inquiry, wants to book a call: Bluequarry Growth"
-- and the free-check email skips it.
--
-- WHAT IT CHANGES. One new function, one new trigger, and `lead_arrived`
-- recreated with one more condition. It does NOT rewrite notify_new_lead(),
-- send_lead_alert() or record_lead_sla_breaches(): those have drifted from git
-- once already (lead-canary.sql explains), and replacing a body to add one
-- branch would silently revert whatever else changed live. A `create trigger`
-- carries no function body, so it cannot revert anything.
--
-- `lead_arrived` IS DEFINED IN TWO FILES. Here it is lead-canary.sql's
-- condition plus one more, so applying this never undoes the canary's
-- suppression. lead-canary.sql's own copy leaves the contact condition out on
-- purpose: that file alone must never stop an inquiry from mailing. The cost
-- of applying them in the wrong order is that inquiries get both emails until
-- this file is re-applied: noisy, never lost. Change the canary condition in
-- both files together.
--
-- NOT CHANGED: the SLA alert. record_lead_sla_breaches() mails at 24h and 48h
-- for any row still at status = 'new', inquiries included. That is the right
-- alarm (the page promises a reply within one business day), but its body
-- says the free-check screen promised a report. Fixing the wording means
-- replacing that function's body, which this file will not do. Move a
-- replied-to inquiry off status 'new' as you would a worked lead.

-- ---------------------------------------------------------------------------
-- 1. The inquiry email.
-- ---------------------------------------------------------------------------
-- Sent through send_lead_alert(), so the recipients, the sender, the hourly
-- flood cap and the delivery log are the ones every other alert uses. The
-- kind is 'new_lead' because lead_alert_log's check constraint allows no
-- other arrival kind, and an inquiry is a lead.
create or replace function public.notify_new_inquiry()
returns trigger
language plpgsql
security definer
set search_path = public, net, vault, extensions
as $fn$
declare
  wants text;
  subj  text;
  body  text;
begin
  -- 'contact:<choice>[:<campaign>]' -> the choice. Field values are
  -- attacker-controlled text; send_lead_alert() sends the body as plain text
  -- and strips control characters from the subject.
  wants := case split_part(new.source, ':', 2)
    when 'audit'    then 'start the audit'
    when 'call'     then 'book a call'
    when 'question' then 'ask a question'
    else 'get in touch'
  end;

  subj := format('New inquiry, wants to %s: %s', wants, new.business);

  body := format(
    E'New /contact inquiry. They want to %s.\n\n' ||
    E'Business: %s\n' ||
    E'Website:  %s\n' ||
    E'Email:    %s\n\n' ||
    E'%s\n\n' ||
    E'Source:   %s\n' ||
    E'Referrer: %s\n\n' ||
    E'The page promised a reply within one business day. Clock started ' ||
    E'%s UTC.\n\n' ||
    E'Lead id:  %s\n' ||
    E'Queue:    select * from public.leads_queue order by created_at desc;',
    wants, new.business, new.website, new.email, new.description,
    new.source, coalesce(new.referrer, '(direct)'),
    to_char(new.created_at at time zone 'UTC', 'YYYY-MM-DD HH24:MI'), new.id);

  perform public.send_lead_alert('new_lead', new.id, subj, body);
  return new;
exception when others then
  -- THE ALERT MUST NEVER COST US THE LEAD (notify_new_lead() has the same
  -- rule). An exception escaping an AFTER trigger aborts the INSERT, PostgREST
  -- returns 500, and the visitor sees "That didn't send" for a request we
  -- would then not have. The log write is guarded too: an error raised in
  -- this handler would escape it.
  raise warning 'notify_new_inquiry failed for %: %', new.id, sqlerrm;
  begin
    insert into public.lead_alert_log (request_id, kind, lead_id, subject, error)
    values (null, 'flood', new.id, 'inquiry alert failed at insert time', sqlerrm);
  exception when others then
    null;
  end;
  return new;
end
$fn$;

-- security definer + the stock public EXECUTE grant would let anon call it.
revoke all on function public.notify_new_inquiry() from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- 2. Route arrivals: inquiries to the email above, the rest as before.
-- ---------------------------------------------------------------------------
-- `like 'contact:%'` on a NULL source is NULL, so a free check with no ?src=
-- never fires the inquiry trigger. In lead_arrived the coalesce does the
-- opposite job: without it, `NULL not like 'contact:%'` is NULL, the WHEN
-- clause is not true, and every organic free check would stop mailing. The
-- same trap lead-canary.sql documents for `<>`.
drop trigger if exists inquiry_arrived on public.leads;
create trigger inquiry_arrived
  after insert on public.leads
  for each row
  when (new.source like 'contact:%')
  execute function public.notify_new_inquiry();

-- lead-canary.sql §1's condition, plus the contact one. See the header.
drop trigger if exists lead_arrived on public.leads;
create trigger lead_arrived
  after insert on public.leads
  for each row
  when (new.source is distinct from 'canary:leads-probe'
        and coalesce(new.source, '') not like 'contact:%')
  execute function public.notify_new_lead();

-- ---------------------------------------------------------------------------
-- 3. After applying.
-- ---------------------------------------------------------------------------
-- Both triggers carry their conditions:
--   select tgname, pg_get_triggerdef(oid) from pg_trigger
--   where tgname in ('lead_arrived', 'inquiry_arrived');
--
-- Then send one real inquiry from the live /contact page with your own
-- address, and confirm one alert went out under the new subject and none
-- under the old one:
--   select sent_at, kind, subject, status_code, error
--   from public.lead_alert_log order by sent_at desc limit 5;
--
-- And confirm a free check still mails as a free check: this file edits the
-- trigger that sends those, so a mistake here is lost lead email.
--   npm run verify:leads   -- its probe row is suppressed by design; submit
--                          -- /free-check once by hand for the real path
