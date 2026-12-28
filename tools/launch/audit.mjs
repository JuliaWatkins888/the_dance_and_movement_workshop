// Read-only pre-launch audit of the production database. Never writes: it only runs find/count
// queries, and the connection is opened with readPreference secondaryPreferred.
//
//   node tools/launch/audit.mjs [outputDir]      (default: tmp/launch, gitignored)
//
// The report holds family names and emails, so keep it out of git and out of shared folders.
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import mongoose from 'mongoose';
import { loadEnv, requireVar } from './env.mjs';

const TEST_PATTERN = /\btest|demo|example\.|fake|sample|asdf|qwer/i;
const EXPECTED_DROP_IN_CENTS = 2200;
const CLASS_CARD_SOURCE_TYPE = 'class_card';

const env = loadEnv();
const outputDir = resolve(process.argv[2] ?? resolve(import.meta.dirname, '../../tmp/launch'));
const now = new Date();

const money = (cents) => `${cents < 0 ? '-' : ''}$${(Math.abs(cents) / 100).toFixed(2)}`;
const day = (date) => (date ? new Date(date).toISOString().slice(0, 10) : '-');
const cell = (value) => String(value ?? '').replace(/\|/g, '/').replace(/\r?\n/g, ' ');
const table = (headers, rows) =>
  rows.length === 0
    ? '_None._\n'
    : [`| ${headers.join(' | ')} |`, `| ${headers.map(() => '---').join(' | ')} |`, ...rows.map((row) => `| ${row.map(cell).join(' | ')} |`)].join('\n') + '\n';
const countBy = (items, keyOf) => items.reduce((map, item) => map.set(keyOf(item), (map.get(keyOf(item)) ?? 0) + 1), new Map());
const groupBy = (items, keyOf) => items.reduce((map, item) => map.set(keyOf(item), [...(map.get(keyOf(item)) ?? []), item]), new Map());

await mongoose.connect(requireVar(env, 'MONGO_URI'), { readPreference: 'secondaryPreferred' });
const db = mongoose.connection.db;
const existing = new Set((await db.listCollections().toArray()).map((c) => c.name));
const all = async (name, filter = {}) => (existing.has(name) ? db.collection(name).find(filter).toArray() : []);

const [users, children, orders, subscriptions, customers, registrations, dropIns, workshopRegs, ledger, consents, cards, schoolYears, courses, calendar, discounts, lessons] =
  await Promise.all([
    all('users'),
    all('children'),
    all('orders'),
    all('billingsubscriptions'),
    all('paymentcustomers'),
    all('classregistrations'),
    all('dropinregistrations'),
    all('workshopregistrations'),
    all('ledgerentries'),
    all('policyconsents'),
    all('classcards'),
    all('schoolyears'),
    all('courses'),
    all('calendarentries'),
    all('discounts'),
    all('privatelessons'),
  ]);
await mongoose.disconnect();

const idOf = (doc) => doc._id.toString();
const userById = new Map(users.map((user) => [idOf(user), user]));
const nameOf = (user) => [user?.firstName, user?.lastName].filter(Boolean).join(' ') || '(unknown)';
const who = (userId) => {
  const user = userById.get(userId);
  return user ? `${nameOf(user)} <${user.email}>` : `(deleted user ${userId})`;
};
const looksLikeTest = (user, kids) => TEST_PATTERN.test(`${user.email} ${nameOf(user)} ${kids.map((k) => `${k.firstName} ${k.lastName ?? ''}`).join(' ')}`);

const childrenByUser = groupBy(children, (c) => c.parentUserId);
const activeRegsByUser = groupBy(registrations.filter((r) => r.status === 'active'), (r) => r.userId);
const isStripeOrder = (order) => order.payment?.provider && order.payment.provider !== 'ledger';
const stripeOrdersByUser = countBy(orders.filter(isStripeOrder), (o) => o.userId);
const liveSubs = subscriptions.filter((s) => s.status === 'active' || s.status === 'past_due');
const liveSubsByUser = countBy(liveSubs, (s) => s.userId);
const customerUsers = new Set(customers.map((c) => c.userId));
const consentsByUser = countBy(consents, (c) => c.userId);
const balanceByUser = ledger
  .filter((entry) => !entry.voidedAt)
  .reduce((map, entry) => map.set(entry.userId, (map.get(entry.userId) ?? 0) + (entry.kind === 'charge' ? entry.amountCents : -entry.amountCents)), new Map());

const isStaff = (user) => user.isOwner || (user.role && user.role !== 'user');
const families = users.filter((user) => !isStaff(user));
const staff = users.filter(isStaff);

const familyRows = families
  .map((user) => {
    const id = idOf(user);
    const kids = childrenByUser.get(id) ?? [];
    const regs = activeRegsByUser.get(id) ?? [];
    const modes = [...countBy(regs, (r) => r.billingMode ?? 'subscription')].map(([mode, n]) => `${n} ${mode}`).join(', ');
    return {
      test: looksLikeTest(user, kids),
      row: [
        looksLikeTest(user, kids) ? 'TEST?' : '',
        nameOf(user),
        user.email,
        day(user.createdAt),
        kids.length,
        modes || '-',
        liveSubsByUser.get(id) ?? 0,
        stripeOrdersByUser.get(id) ?? 0,
        customerUsers.has(id) ? 'yes' : '',
        money(balanceByUser.get(id) ?? 0),
        consentsByUser.get(id) ?? 0,
      ],
    };
  })
  .sort((a, b) => Number(b.test) - Number(a.test) || String(a.row[1]).localeCompare(String(b.row[1])));

const realWithStripeState = familyRows.filter((f) => !f.test && (Number(f.row[6]) > 0 || f.row[8] === 'yes'));

const showSemesterRows = schoolYears.flatMap((year) =>
  (year.semesters ?? []).map((semester) => [
    year.name,
    semester.name,
    day(semester.startDate),
    day(semester.endDate),
    semester.isShowSemester ? 'ON' : '',
    day(semester.withdrawalLockDate),
  ]),
);

const dropInRows = courses
  .filter((course) => course.dropInPriceCents !== EXPECTED_DROP_IN_CENTS)
  .map((course) => [course.name, course.dropInPriceCents == null ? '(blank: no drop-ins)' : money(course.dropInPriceCents), course.isPublished ? '' : 'unpublished']);

const closureRows = calendar
  .filter((entry) => entry.isStudioClosed && new Date(entry.endDate) >= now)
  .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
  .map((entry) => [day(entry.startDate), day(entry.endDate), entry.title, entry.isPublished ? '' : 'unpublished', day(entry.createdAt)]);

const appliesToCards = (discount) => {
  if (discount.scope === 'order') return true;
  const types = discount.target?.sourceTypes ?? [];
  return types.length === 0 || types.includes(CLASS_CARD_SOURCE_TYPE);
};
const discountRows = discounts
  .filter((d) => d.isActive && appliesToCards(d))
  .map((d) => [d.code, d.kind === 'percent' ? `${d.value}%` : money(d.value), d.scope, (d.target?.sourceTypes ?? []).join(', ') || '(every item type)']);

const pendingRows = orders
  .filter((o) => o.status === 'pending')
  .map((o) => [idOf(o), who(o.userId), day(o.createdAt), money(o.totals?.totalCents ?? 0), o.payment?.provider]);

const subRows = liveSubs.map((s) => [
  who(s.userId),
  s.status,
  (s.lines ?? []).filter((line) => line.status !== 'removed').map((line) => line.name).join('; '),
  day(s.currentPeriodEnd),
  s.providerSubscriptionId,
]);

const report = `# Pre-launch production audit

Generated ${now.toISOString()} from the database in MONGO_URI. Read-only: nothing was changed.

## Summary

- Users: ${users.length} (${families.length} family accounts, ${staff.length} staff/owner)
- Family accounts that look like test data: ${familyRows.filter((f) => f.test).length}
- Students: ${children.length}
- Active class registrations: ${registrations.filter((r) => r.status === 'active').length}; active drop-ins: ${dropIns.filter((d) => d.status === 'active').length}; workshop registrations: ${workshopRegs.length}; class cards: ${cards.length}; private lessons: ${lessons.length}
- Orders: ${orders.length} (${orders.filter(isStripeOrder).length} through Stripe, all of them test mode)
- **Active/past-due Stripe subscriptions: ${liveSubs.length}.** Every one is a test-mode subscription. None will renew once live keys are in.
- **Stored Stripe customers: ${customers.length}.** All test mode. Fixed in code (fix/live-mode-stale-customer): checkout replaces them on next use.
- **Real-looking families with Stripe test-mode state: ${realWithStripeState.length}.** See section 2.

## 1. Family accounts

TEST? = the name, email or a student's name looks like test data. Check every row by eye; the pattern is a guess.
Stripe subs = active/past-due test-mode subscriptions. Stripe orders = orders paid through Stripe (test mode).

${table(['', 'Name', 'Email', 'Created', 'Students', 'Active class regs (billing)', 'Stripe subs', 'Stripe orders', 'Stripe customer', 'Ledger balance', 'Signatures'], familyRows.map((f) => f.row))}
## 2. Real-looking families with test-mode Stripe state

These need a decision before live keys. A test-mode subscription won't bill in live mode, so the class would run unpaid.
The usual fix is CMS → Subscriptions → Cancel, then re-register at Front Desk as Pay in person (or have the family check out online with a real card).

${table(['Name', 'Email', 'Stripe subs', 'Stripe orders'], realWithStripeState.map((f) => [f.row[1], f.row[2], f.row[6], f.row[7]]))}
## 3. Active / past-due Stripe subscriptions (all test mode)

${table(['Account', 'Status', 'Classes on it', 'Paid through', 'Stripe id'], subRows)}
## 4. Staff and owner accounts

Each one should change any password that was shared during staging.

${table(['Name', 'Email', 'Role', 'Owner'], staff.map((u) => [nameOf(u), u.email, u.role, u.isOwner ? 'yes' : '']))}
## 5. Semesters and show-semester locks

Expected: only Winter/Spring is a show semester, locking 2027-03-29. Anything else ON is probably left over from QA.

${table(['School year', 'Semester', 'Starts', 'Ends', 'Show semester', 'Lock date'], showSemesterRows)}
## 6. Courses whose drop-in price isn't $22

${table(['Course', 'Drop-in price', ''], dropInRows)}
## 7. Upcoming studio closures

Check for test closures added during QA (drop-ins, private lessons).

${table(['From', 'To', 'Title', '', 'Created'], closureRows)}
## 8. Active promo codes that can currently apply to class cards

${table(['Code', 'Value', 'Scope', 'Item types'], discountRows)}
## 9. Pending orders

${table(['Order', 'Account', 'Created', 'Total', 'Provider'], pendingRows)}`;

mkdirSync(outputDir, { recursive: true });
const file = resolve(outputDir, `audit-${now.toISOString().replace(/[:.]/g, '-')}.md`);
writeFileSync(file, report);
console.log(report.split('## 1.')[0]);
console.log(`Full report: ${file}`);
