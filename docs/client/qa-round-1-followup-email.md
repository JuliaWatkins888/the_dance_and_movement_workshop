<!--
DRAFT: QA round 1 follow-up email to Julia.
Everything between "START OF EMAIL" and "END OF EMAIL" is the email. Below that is a dev-only
checklist for August's walk. It is not part of the email.
Lines starting with [AUGUST: ...] are decisions for you. Resolve or delete them before sending.
Tip: open this in VS Code's Markdown preview and copy from there, so the formatting pastes into Gmail.
-->

# ===== START OF EMAIL =====

**Subject:** Staging update: everything from your QA notes (minus PayPal)

Hi Julia,

A new version of your staging site is up with the changes from your QA notes. It's the same link and the same login as before, and it's still the staging site, so nothing here touches thedanceandmovementworkshop.com. Click around, try things and break things.

I took your notes (and Martin's questions) and broke them into 17 separate pieces of work. 16 of them are done and on staging. The 17th is PayPal, and I explain at the bottom why that one is waiting.

This email is long bc there's a lot in it. Each section says what changed and then gives you the exact steps to try it yourself. You don't have to get through it all in one sitting. Work through it a section at a time and send me notes as you go.

## Before You Log In: The "Wake Up" Step

Same as last time, we're still on Render's free tier, so the site goes to sleep when nobody is using it.

1. Go here first: https://the-dance-and-movement-workshop-sx1n.onrender.com/health
2. Wait until the page says {"status":"ok"}. You might see a Render loading page, which is normal, just keep waiting.
3. Then go to the site: https://the-dance-and-movement-workshop-1.onrender.com
4. The CMS (admin area) is at https://the-dance-and-movement-workshop-1.onrender.com/cms

## Before You Start: A Few Things to Set Up

A lot of the new stuff needs something to exist first. Most of these are things you'd set up for launch anyway, so it's not wasted time.

1. **A test family.** Create a parent account on the site (or use one you already made) and give it an obvious name like "Test Family" so we can tell it apart from real families later. Under **Profile → Students**, add:
   - a kid who is 7 or older (born 2017 or earlier, in the age range of one of your kids' classes)
   - a younger kid (born 2020 or later, if you have a class that fits)
   - an adult student (born 2000, for example), like the adult kids whose parents pay for them
2. **An adult class.** Make sure at least one course has a minimum age of 18. Your adult classes should already be set up that way.
3. **Drop-in prices.** CMS → **Classes** → edit a course → **Drop-in Price** → $22.00 → Save. (More on this in the drop-in section.)
4. **Class cards.** CMS → **Classes** → **Class Cards** tab → add "5-Class Card", 5 classes, $80, and "10-Class Card", 10 classes, $160.

Stripe is still in test mode, so no real cards get charged. Use the same test card as last time:

- Card number: 4242 4242 4242 4242
- Expiry: any future date (12/34)
- CVC: any three numbers (123)

---

## 1. Image Uploads (Fixed)

This one was on me. Cloudflare was set up fine on your end, but I had put the storage settings on the wrong one of our two servers. Once I moved them over, uploads started working. While I was in there I also fixed a compatibility issue with Cloudflare and made the error messages useful: if an upload ever fails now, the CMS tells you why instead of just "Upload failed."

About the PDFs: the site only takes images (JPEG, PNG, WebP and GIF, up to 5 MB), and that's on purpose. Choosing anything else now shows a clear message right away instead of an error. **Where were you trying to upload a PDF?** If you need somewhere to post documents (registration forms, recital packets, policies), lmk and we can add that.

**Try it:**

1. CMS → **Gallery**: upload a JPEG and a PNG. Both should show up.
2. CMS → **Staff**: edit someone and change their photo.
3. CMS → **Classes**: edit a program and change its image.
4. CMS → **Workshops** and **Events**: change the image on one of each.
5. CMS → **Products**: add an image to a product. (Merch is still switched off on the public site, but the upload should work.)
6. CMS → **Settings**: change the logo or the home page image, then change it back.
7. Try uploading a PDF in any of those places. You should get "Only JPEG, PNG, WebP or GIF images (max 5 MB) can be uploaded here" and nothing uploads.

Since storage works now, you can start loading gallery photos whenever you want.

## 2. "Continue Shopping" (Fixed)

The button was hardwired to the merch page, which isn't published yet, so clicking it did nothing. Now it takes you back to whatever you were buying: a class goes back to Classes, a workshop to Workshops, an event to Events.

I also changed what happens when you click Add to Cart. It now takes you straight to your cart instead of leaving you on the class page hunting for the cart icon. The assumption is people are usually buying one thing at a time, and if they want more they hit Continue Shopping.

**Try it:**

1. As your test family, open a class, pick a time, a student and a plan, and click **Add to cart**. You should land on the cart.
2. Check out with the test card.
3. On the order confirmation page, click **Continue shopping**. You should land on the Classes page.
4. With an empty cart, open the cart. **Continue shopping** goes to Classes.
5. If you want to be thorough, do the same with a workshop (lands on Workshops) and an event (lands on Events).

## 3. "Child" Is Now "Student," With No Age Limit

Everywhere the site said "Child" it now says "Student" (Add Student, the Students tab on the profile, the Students section in the CMS). The under-18 limit is gone, so parents can add their adult kids. Age rules for classes still work off the birthdate, so an adult student on a parent's account can register for your 18+ classes.

**Try it:**

1. As your test family, go to **Profile → Students** and click **Add Student**. A birthdate in 2000 is accepted.
2. Try a birthdate in the future. It's rejected.
3. Register the adult student for an 18+ class from the parent's account. It should go through like any other registration.
4. In the CMS, the sidebar says **Students**.

## 4. Add a Student Right From the Registration Screen

The "Add a student" button on a class or workshop page now opens the add-student form right there, instead of sending the parent off to their profile and losing their place. It shows up whether or not they already have students, since a family might be adding a second kid.

**Try it:**

1. Open a class, pick a time and plan, and click **Add a student**.
2. Fill in a student who fits the class's age range and save. The form closes, you're still on the class page with your time and plan still picked, and the new student is selected.
3. Do it again with a student who's outside the age range. They're added to the account, and you get a note that they aren't in the age range for this class.
4. Do the same on a workshop page.

## 5. Policy Agreement and Signature

Families now have to read and sign your studio policies before they can pay for a class, workshop, drop-in or class card. They check a box saying they agree and type their full legal name. Merch and event tickets don't ask for this.

- **How often:** once per school year per account, and again if you change the policies.
- **Editing policies:** any change to a title, the wording or the order counts as a new version, so every family is asked to sign again at their next registration. Make your edits in one go if you can. Families who already registered aren't affected until they register again.
- **Your records:** CMS → **Users**, then click the signature icon next to a person. You'll see each signature with the name, date and IP address, and the exact policy text they agreed to, even if you've edited the policies since. Each one has a **Print** button.
- **Paper copies:** if a family signs on paper, you can record that in the same place. It's saved under your name and can't be edited afterward.

While I was testing this I also cleaned up the checkout form. Before, if something was missing and you clicked Place Order, nothing happened. Now you get an alert and every missing field is marked in red at the same time, including the card fields.

Before families start signing, please read through your policies on the site to make sure they're the wording you want. If you need this to meet a specific legal standard, it's worth having your attorney look over the wording and the checkbox-and-typed-name approach.

**Try it:**

1. With an account that hasn't registered for anything this school year, add a class to the cart and go to checkout. There's a **Studio Policies** section.
2. Click **Place order** without checking the box or typing a name. You get an alert and the missing fields turn red.
3. Check the box, type a name, pay with the test card.
4. Register for a second class on the same account. The policies section doesn't show up this time.
5. CMS → **Policies**: make a small edit and save. Register again on the test account. It asks you to sign again.
6. Check out with only an event ticket in the cart. No policies section.
7. CMS → **Users** → signature icon on the test account. Both signatures are there with the text as it was when signed. Try **Print**, and try recording a paper signature.
8. As the test family, **Profile → Registrations** shows "Policies signed for 2026–27 on (date)."

## 6. Withdrawals and Show Semesters

Your base rule already matched how the site works: families can cancel a monthly class from their profile anytime, it stops the next 1st-of-the-month charge, and the dancer keeps their spot through the month they already paid for. Semester and year plans are paid up front and can't be cancelled online.

For show semesters, there's now a withdrawal lock. It stays off until you turn it on.

**Setting it up:**

1. CMS → **Classes** → **School Years** → edit the school year.
2. Under the semester, switch on **Show semester**.
3. Choose the **Withdrawal Lock Date**. It has to fall inside that semester.
4. Click **Save**.

The lock applies as soon as its date arrives, including to families who are already registered. If you change the date or switch it off, that takes effect as soon as you save.

**Who is locked:** from the lock date through the last day of the semester, families can't cancel online for dancers on a monthly plan who are 7 or older on the lock date, or adults on a monthly plan who registered themselves. Dancers under 7 can still cancel as usual. A dancer who turns 7 after the lock date can also still be withdrawn.

**What families see:**

- **When they sign up:** each class time in a show semester shows a notice like "Spring is a show semester: monthly withdrawals close Apr 15 for dancers 7+."
- **Before the lock date:** nothing changes.
- **From the lock date on:** the Cancel button is replaced with "Withdrawals for this class are closed for the show. Please contact the studio." with a link to your contact page.

**When a family contacts you to withdraw anyway:**

1. CMS → **Subscriptions** and find the family. Each class now shows which dancer it's for, so siblings in the same class are easy to tell apart.
2. If they have more than one class on the subscription, click **Cancel item** next to the right dancer. Their other classes keep billing.
3. If they only have one class, click **Cancel**. Don't use Cancel on a subscription with several classes unless you mean to stop all of them, bc it ends billing for every dancer on it.

Billing stops right away with no refund, the dancer attends through the month already paid, and it can't be undone.

**Good to know:** the lock actually kicks in around 7 or 8 PM the night before your chosen date (the system changes dates on UTC time, not ours), so families lose the last few hours of the day before. And if you have two show semesters, each gets its own lock date.

**Try it:**

1. As your test family, register the 7+ student and the younger student for monthly plans in a class that meets this semester. Check out.
2. **Profile → Registrations**: both show a **Cancel** button.
3. CMS → **Classes** → **School Years** → edit → switch on **Show semester** for the current semester and set the lock date to today. Save.
4. Refresh the profile. The 7+ dancer now shows the "closed for the show" message. The younger dancer still has **Cancel**.
5. Open the class page. The class times show the show-semester notice.
6. CMS → **Subscriptions**: withdraw the 7+ dancer with **Cancel item** (or **Cancel** if they're alone on it). It works even though the family can't do it.
7. Switch **Show semester** back off when you're done, unless you want it on.

## 7. Family Accounts: Charges, Cash and Checks

This is the Jackrabbit-style ledger you asked for. Every family now has an account with a running balance. You can add one-off charges (costumes, fees, whatever isn't merch), record cash and check payments, and families can pay what they owe online.

- **Adding a charge:** CMS → **Accounts** → search the family → **Add charge**. Enter a description, amount and category. A student and due date are optional. You can also get to an account from the wallet icon in **Users**, or **View account ledger** on an order.
- **Recording cash or a check:** open the account → **Record payment** → amount, method and date received. A check also needs its check number. Tick specific charges to pay them, or leave them unticked and it pays the oldest charges first. If someone pays before there's a charge (your mom's $22), it sits on the account as a credit and gets used automatically on the next charge.
- **Fixing a mistake:** click **Void** on the entry and give a reason. It stays on the ledger crossed out and stops counting toward the balance. Nothing is ever deleted. **Families can see the void reason**, so word it accordingly.
- **How families pay:** on their profile under **Billing**, they click **Pay** and check out by card. They pay all open charges together, and promo codes don't apply to balances.
- **Online orders** show up on the ledger automatically as a charge and a matching payment, so they don't change the balance. That only applies to orders from this update on, not older test orders.
- **Refunds:** marking an order **Refunded** in **Orders** updates the ledger but doesn't send the money back. You still issue the refund in Stripe.
- **Matching your deposits:** at the bottom of **Accounts**, pick a date range and method and click **Export CSV** for a spreadsheet of payments received. The Dashboard also has a new **Outstanding Balances** card.

One thing to check with your accountant: no sales tax is added to these charges. The family pays exactly the amount you enter. If something you charge for is taxable (like a costume), include the tax in the amount and ask your accountant how to report it.

**Try it:**

1. CMS → **Accounts** → search your test family → **Add charge**: "Costume", $45, category Costume.
2. As the test family, **Profile → Billing** shows a $45 balance. Click **Pay**, check out with the test card. The balance goes to $0.
3. Back in the CMS, add a $22 charge, then **Record payment**: $22, Cash. Balance back to $0.
4. Record a check payment with a check number (it'll show as a credit if nothing is owed).
5. **Void** that check payment with a reason. It's crossed out and the balance updates. As the family, you can see the reason.
6. **Export CSV** for today. The cash payment is there and the voided check isn't.
7. The class you bought in section 2 shows on the ledger as a charge and a payment that cancel out.
8. Dashboard: the **Outstanding Balances** card shows anyone who owes.

## 8. Front Desk Registration

For parents and grandparents who don't want to use the site, there's a new **Front Desk** page in the CMS. It walks you through it top to bottom: find or create the account, add their students, pick classes/workshops/drop-ins/class cards, get the policies signed, and choose how they're paying. It uses the same age, class-size and pricing rules as the website.

- **Accounts:** search by name, email or phone, or create a new one. An email is required. Accounts can now hold a phone number too.
- **Policies:** if the family hasn't signed this year, the page shows them. They can type their name on your screen, or you tick that they signed a paper copy.
- **Card now:** the family types their card on your screen (it asks for their billing address, like checkout). Monthly classes then renew on that card on the 1st, same as online.
- **Pay in person:** nothing goes on a card. The total goes on their account (section 7), and you can record cash or a check right there. Monthly classes add that month's tuition to their account on the 1st. The first month is added when you register them.
- **Withdrawing:** CMS → **Users** → the family's **Registrations** button → **Withdraw**. A month that's already been billed stays owed and the dancer finishes it. To waive it, void that month's tuition in **Accounts**.
- Families on pay-in-person monthly can't cancel from their profile. They ask you and you withdraw them here.
- **Passwords:** accounts made at the desk don't have a password yet. When a family wants to log in online, set one for them in **Users** (see section 14).

**Try it:**

1. CMS → **Front Desk** → create a new account, e.g. "Test Grandparent" with a made-up email.
2. Add a student.
3. Add a monthly class for that student.
4. Policies: tick **Family signed a paper copy**.
5. Payment: **Pay in person**, record the first month in cash.
6. Review and submit. The confirmation has links to the order, the ledger and their registrations. The ledger shows the tuition charge and the cash payment.
7. Do it again for the same family with **Card now** and the test card. Afterwards the subscription shows in CMS → **Subscriptions**.
8. Try a semester plan and a workshop too, both ways.
9. CMS → **Users** → Test Grandparent → **Registrations** → **Withdraw** the pay-in-person monthly class.
10. CMS → **Users** → set a password for Test Grandparent and log in as them on the site. Their registrations are on their profile.

The next month's tuition for pay-in-person families shows up on or after the 1st, so you'll see that part on Dec 1.

## 9. Drop-ins

Drop-ins are in. Each course has its own drop-in price, set in CMS → **Classes** → edit the course → **Drop-in Price**. New courses start at $22.00. Existing courses are blank, which means no drop-ins until you enter a price, so you pick which classes offer them.

- **Online:** on a class page, families pick a time, the student, then **Drop-in** and a date from the next six weeks. Days the studio is closed don't show up, and a date can be booked until the class starts. Same age rules as regular registration. A drop-in uses a seat for that date only, so a full class can't take drop-ins.
- **Makeup classes:** a dancer who's enrolled in one time can drop in to a different time of the same course. They just can't drop in to the class they're already in.
- **At the front desk:** in **Front Desk**, choose **Drop-in** when adding items. For cash, choose **Pay in person** and record it. It shows on their account as a charge and a payment.
- **Cancelling:** families can't cancel a drop-in themselves. CMS → **Users** → **Registrations** → **Cancel** next to the drop-in. That frees the seat. If they should get their money back, refund the order (or void the charge in Accounts if they paid at the desk).
- **Promo codes** only apply to drop-ins if you tick **Drop-ins** under the code's item types.
- One thing to be aware of: drop-ins can't overbook a class, but a regular monthly/semester registration doesn't look at drop-ins. So if a class has one seat left and someone has a drop-in on a certain date, a new regular registration can still take that seat and that one date runs one over. I don't expect it to come up much, but lmk if it does.

**Try it:**

1. Set a drop-in price on a course (see "Before You Start").
2. As the test family, open that class, pick a time and a student, choose **Drop-in**, pick a date, add to cart, check out. It shows under **Profile → Registrations**.
3. CMS → **Calendar**: add a closure on one of the upcoming class days. That date disappears from the drop-in list.
4. Try a student outside the age range. Not allowed.
5. CMS → **Front Desk**: add a **Drop-in** for a student, **Pay in person**, $22 cash. **Accounts** shows the charge and the cash payment.
6. CMS → **Users** → **Registrations** → **Cancel** the drop-in. The seat shows as available again on the class page.

## 10. Adult Class Cards and Check-in

Class cards are set up the way you described: adults only, and they never expire. You create the cards yourself in CMS → **Classes** → **Class Cards** (5-Class Card, 5 classes, $80 and 10-Class Card, 10 classes, $160). You can change prices or add other sizes whenever you want. A change only affects cards bought after it.

- **Buying:** adults see a **Buy a class card** box on every adult (18+) class page. A card can be bought for the account holder or a student who is 18 or older, never a younger student. At the front desk, choose **Class card** when adding items. Cash or check works like other desk sales, and the card can be used right away.
- **Using a card:** there's a new **Check-in** screen in the CMS that your teachers and desk staff can open. It lists the day's classes and who's in them. In an adult class, pick the adult and press **Use 1 class**. Tapped the wrong person? Press **Undo**. Someone can only be checked in once per class, and a full class can't take a card check-in.
- **Balances:** adults see their remaining classes and every class they've used under **Profile → Registrations**. You see the same under **Users → Registrations**.
- **Sharing:** each card belongs to one person and can't be shared between two adults on the same account.
- **Refunds:** mark the card's order **Refunded** in **Orders**. That cancels the card, and any classes left on it can't be used.

**Try it:**

1. Create the two card types (see "Before You Start").
2. Log in as an adult account (or the test family, buying for the adult student). Open an adult class, **Buy a class card** → 5-Class Card → add to cart → check out. **Profile → Registrations** shows 5 classes left.
3. Open a kids' class page. No class card box.
4. CMS → **Check-in**. Check-in works for today or past dates, so if no adult class meets today, pick a recent date when one did. Find the adult class, pick the adult, **Use 1 class (4 left)**. Their profile now shows 4 left.
5. Try checking them in to the same class again. They're no longer in the list.
6. Press **Undo**. Back to 5.
7. CMS → **Front Desk**: sell a class card, **Pay in person** with cash. The card works right away and **Accounts** shows the charge and payment.
8. CMS → **Orders**: mark the online card order **Refunded**. The card shows as refunded and drops out of the Check-in list.
9. If you have a teacher (contributor) login, sign in with it. **Check-in** is in their sidebar.

## 11. Private Lessons

Private lessons are set up by you in the CMS under **Private Lessons**. Families can't book them online. Sunday's "By Appointment Only" on the Contact page (section 12) links to the contact form for requests.

- Each lesson can repeat weekly (like Abrianna's Thursday Jazz Private) or happen once. Studio closures and holidays skip a lesson automatically, the same as classes.
- You can cancel or move a single lesson from the **Schedule** tab before it starts. Cancelled lessons aren't charged.
- After each lesson, its rate is added to the family's account balance (section 7). They can pay online from their profile, or you record cash or check in **Accounts**. To waive a lesson that already happened, void its charge in Accounts.
- Families see their upcoming private lessons on their profile. Lessons never appear on the public calendar, and student names are never shown publicly.
- Admins and editors can manage private lessons. You can give it to others in **Permissions** ("Private Lessons").

I didn't get a chance to dig into Abrianna's setup in Jackrabbit, so I built this off your description. If JR tracks something you rely on that this doesn't (like which room, or attendance), lmk and I'll add it.

**Try it:**

1. CMS → **Private Lessons** → **Lessons** → **New private lesson**. Pick your test family, a student, an instructor, "Jazz Private", weekly on Thursday, 5:00–5:30 PM, starting a few Thursdays ago, $45.
2. **Schedule** tab: it shows every Thursday.
3. CMS → **Calendar**: add a closure on an upcoming Thursday. The lesson disappears that week.
4. Back in **Schedule**: cancel one upcoming date and move another. Both are marked, and **Restore** / **Undo move** put them back.
5. Open the family's ledger (from the lesson, or **Accounts**). Each past Thursday has a $45 "Private lesson" charge.
6. As the family, **Profile → Registrations** shows the lesson with its upcoming dates. The public **Calendar** page shows nothing for it.
7. Try deleting the lesson. It won't let you, bc it already has charges. Use **End** instead. No dates after the end date show up or get charged.

## 12. Studio Hours and Contact Info

You couldn't find it bc it wasn't there, it was hardcoded. You can now edit it yourself: CMS → **Settings** → scroll to **Studio Info**. Each item has its own **Save** button, so save each one you change.

- **Name, address, phone and email.** The address also updates the map on the Contact page and any events marked "At the studio."
- **Facebook and Instagram:** paste the full link. Leave one blank to hide its icon.
- **Hours:** each day takes any text, like "3:00 PM – 8:30 PM", "Closed" or "By Appointment Only". You can also add a link to make that day clickable.

Sunday now says "By Appointment Only" and links to your contact form with the subject filled in as "Private lesson." Visitors need to be logged in to send it, same as any other message through the form.

**Try it:**

1. Open the **Contact** page on the site. Sunday says "By Appointment Only." Click it: the contact form opens with "Private lesson" filled in.
2. CMS → **Settings** → **Studio Info**: change Monday's hours, save, refresh the Contact page.
3. Change the phone number, save, refresh. Then change both back.

## 13. Melissa: Time Clock Without the Staff Page

I didn't create Melissa's account, bc you can do the whole thing yourself in the CMS:

- **Create her account:** CMS → **Users** → add a new user with her name and email, a temporary password (at least 8 characters), and the role **Contributor**. Then share the login with her.
- **Narrow her permissions:** contributors can manage things like classes, staff and policies by default. Go to **Permissions**, open Melissa's entry, switch off anything she doesn't need, and save. Her time clock access isn't in that list and stays on.
- **Keep her off the Staff page:** she only appears there if you add her under **Staff**, so if she won't be teaching there's nothing to do. If you do need to assign her to classes or workshops, add her under Staff and switch off **Show on Staff page**. Her name still shows on the classes and workshops she teaches.
- **Clocking in:** Melissa signs in at https://the-dance-and-movement-workshop-1.onrender.com/time

**Try it:** set up Melissa's account as above, then sign in as her at /time and clock in and out. Check the public **Staff** page to make sure she isn't on it.

## 14. Forgot Password

A "Forgot password?" link on the login screen needs the site to be able to send email, and it can't do that today. I held off on adding it bc it means signing you up for another outside service. You can already reset anyone's password yourself in the CMS:

- **Resetting a password:** CMS → **Users** → find the person → pencil icon. Enter a temporary password (at least 8 characters) under **New Password** and click **Save Changes**. The field hides what you type, so type carefully.
- **Who can do this:** you, and anyone with the Admin role. An admin can't reset an account with more permissions than they have. If saving fails, that's probably why, and you'll need to do it.
- **What happens next:** the old password stops working right away and the person is signed out everywhere. Give them the temporary password and ask them to change it under **Change Password** in their account. The site doesn't force them to, so it's worth asking.
- **Check who's asking:** nothing verifies the person's identity for you, so make sure it's really them.
- **Still locked out?** After too many wrong attempts, the site can make someone wait up to an hour, even with the new password.
- **Your own password:** nobody can reset the owner account from the CMS. While logged in you can change it under Change Password. If you forget it, contact me and I'll fix it, so please keep it somewhere safe.

If you'd like families to reset their own passwords without calling you, we'd need to add an email provider. Some have a free tier, so it wouldn't necessarily cost you anything, but it would mean another account in your name, possibly another card on file, and a few settings on your domain. It would also let the site send other emails later, like receipts. It's already scoped out, so just lmk if you want it.

**Try it:** CMS → **Users** → your test family → pencil → set a new password → Save. Log in as them with the old password (fails), then the new one (works).

## 15. Martin's Question: "What If the Payment Link Breaks?"

Good question. There's no separate payment link that can break. The card form on checkout is Stripe's own, built into the site. When payments have trouble, it's almost always one of two things: the Stripe keys on the server were changed, or Stripe can't deliver its confirmation messages to the site. The second one matters most for monthly tuition, bc renewals are recorded only through those messages.

- **Check it yourself:** the CMS has a new **Payment Health** page, also shown as a card on the Dashboard. It checks Stripe live and shows green, amber or red with a plain-English reason and what to do. It also lists orders stuck waiting on payment, families whose monthly card was declined, and every message Stripe has sent the site.
- **Fix it yourself:** I wrote a step-by-step guide (attached) for you and Martin covering checkout failing for everyone, a family charged but the order stuck, a declined monthly renewal, a family who paid but has no registration, and refunds. Most fixes happen in the Stripe Dashboard and the CMS. Changing a Stripe key on the server is the one step that needs me.
- **A Stripe setting to turn on (you):** in the Stripe Dashboard, go to Settings → Billing → Subscriptions and emails, and turn on the emails Stripe sends when a card payment fails, with the link that lets the customer update their card. Stripe sends these itself at no cost, so a family with an expired card can fix it without calling you.
- **If a family wants to pay cash after a declined card:** cancel their monthly plan in CMS → **Subscriptions**, re-register the dancer at the **Front Desk** as "Pay in person," and record the cash there. Cancelling a plan withdraws the dancer, so do the re-registration right away.
- **Refunds** are two steps: refund the payment in the Stripe Dashboard, then mark the order **Refunded** in the CMS so the family's account is correct. Stopping a monthly plan or withdrawing a dancer is separate.
- It'd help to invite Martin to your Stripe account (Settings → Team) so he can follow the guide.

**Try it:**

1. CMS → **Dashboard**: there's a **Payment Health** card. Click **Open Payment Health**.
2. Place a test order on the site, then click **Check again**. Under **Messages from Stripe** you should see "Payment succeeded · Processed" with the order number.
3. Read through the checks. Green is good. Amber means something's worth a look but payments are going through. Red means something's broken right now.

[AUGUST: confirm what staging shows on Payment Health during your walk. If it's amber bc of test mode, add a sentence here saying that's expected on staging.]

---

## Not Included Yet: PayPal

PayPal is the one item from your notes that isn't in this round. Stripe can add PayPal as a payment option, but from what I can see that's only available to businesses in Europe and the UK, not the US. So for you, PayPal most likely means connecting your own PayPal business account to the site directly, which is a bigger job and needs some back and forth with you and your PayPal account to set up.

Since you said it's not urgent, I'm slating it as a follow-up after December 1. When we get there I'll need a bit of your time to log into Stripe and PayPal together and confirm what your accounts support, and then I can give you a clear picture of what it involves. Until then, card payments work as they do now.

[AUGUST: Julia's last note asked for group registrations (e.g. a troop leader entering "Scout Troop 230" for a workshop instead of every kid's name). That wasn't one of the 17 tickets and nothing was built for it. Pick one and delete the other:
(a) "Group registrations (your Girl Scout troop example) didn't make it into this round. I want to talk through how you'd want it to work (one price for the whole group? a headcount? does it take seats?) before I build it, so let's add it to the follow-up after December 1 with PayPal."
(b) Leave it out of this email and handle it separately.]

## A Few Questions for You

1. **PDFs:** where were you trying to upload one, and do you need somewhere on the site to post documents?
2. **Show semesters:** which semester(s) are show semesters this year, and what date should withdrawals lock? You can set this yourself (section 6), or send it to me. You may also want to add the 7+ show rule to your written Withdrawal Policy, since right now it only says notice is due before the 1st.
3. **Drop-ins:** is $22 the drop-in price for every class, including 30-minute and kids' classes, or only some?
4. **Class cards:** I set it up so cards work in every adult class and each card is for one person. Is that right?
5. **Password reset:** are you ok with resetting passwords from the CMS for now, or do you want the email option (section 14)?
6. **Policies:** please read through them on the site before families start signing (section 5).

## What's Still Left

- Loading your current families and enrollments (once your spreadsheet is ready)
- Gallery photos (storage works now, so you can start uploading these yourself whenever you want)
- Changing everyone's temporary passwords to something private before launch
- PayPal, after December 1
- Moving off the free tier and pointing thedanceandmovementworkshop.com at the new site

Like last time, spend some time clicking around over the next few days, especially the Front Desk, Accounts and registration, since those are what you and your desk people will use every day. I'm sure some of it won't quite match how you run things, so lmk.

Looking forward to hearing your thoughts!

August

# ===== END OF EMAIL =====

---

# Dev-only: August's walk checklist (not part of the email)

Things the tickets list as unverified or deploy-only, plus decisions to make before sending.

## Before sending

- [ ] Resolve the two `[AUGUST: ...]` lines in the email (Payment Health on staging; group/troop request).
- [ ] Attach the payments guide. `docs/runbooks/payments.md` has a Mermaid diagram that won't render
      in Gmail, so export it to PDF (or paste as a Google Doc) first.
- [ ] Ticket statuses: QA-01 is still `in-progress`, QA-11 to QA-16 are `review`. Close them as the
      walk passes.
- [ ] The email asks Julia to name test accounts "Test …". Decide whether you'll wipe test data
      before launch and tell her if so (the email doesn't promise it).
- [ ] Section 8 says the desk card flow asks for a billing address. QA-12 taxes card-at-desk with
      Stripe Tax, but the Sept 30 email told Julia tax isn't enabled yet. Confirm what staging does and
      whether either email needs a line on tax.

## Unverified items from the tickets

- [ ] **QA-01:** every upload purpose works on staging (gallery, staff, program, product, workshop,
      event, logo/hero), and replacing/deleting an image removes the old object from the R2 bucket
      (check in the Cloudflare dashboard).
- [ ] **QA-08:** reset one test account's password in the deployed CMS (the ticket says do this before
      sending the note).
- [ ] **QA-09 step 8:** in CMS → Users → signature dialog, the stored IP is your real IP, not Render's
      load balancer. If it's a Render internal address, `TRUST_PROXY` isn't set on the API service.
- [ ] **QA-11 to QA-15:** acceptance criteria are all "awaiting manual check". The email's "Try it"
      steps cover them.
- [ ] **QA-12:** next-month tuition accrual for pay-in-person monthly classes can only be seen on or
      after Dec 1. Recheck then (open the account in Accounts or load the Dashboard to trigger it).
- [ ] **QA-14:** check-in only allows today or past dates. Pick a recent date with an adult class.
- [ ] **QA-16:** the env-var breakage tests (wrong `STRIPE_WEBHOOK_SECRET` / `STRIPE_SECRET_KEY` turn
      the card red) are in the ticket's manual test plan. Do them locally, not on staging while Julia
      is clicking around. The 3-D Secure card `4000 0027 6000 3184` (close the challenge) leaves an
      order pending; after an hour it appears under "Orders waiting on payment for over an hour".

## Known gaps worth keeping in mind (mentioned to Julia where relevant)

- Term registrations don't count drop-ins or class-card check-ins, so a date can run one over capacity
  (QA-13, QA-14). Mentioned in section 9.
- Marking an order "cancelled" (not "refunded") leaves a class card active (QA-14).
- Marking an order Refunded doesn't withdraw a dancer or stop a subscription (QA-16).
- A failed-then-retried payment keeps the policy signature (QA-09), by design.
- The login pages still show nothing about forgotten passwords. A "Forgot your password? Contact the
  studio" line needs no email provider but wasn't added (QA-08).
- Possible follow-up: customer/email search in CMS Orders (QA-16).
