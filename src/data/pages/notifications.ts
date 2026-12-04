import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/notifications",
    title: "Notifications",
    eyebrow: "08 / Notifications",
    h1: "The Right People Hear About It, Once",
    lead: "Every step of an expense triggers targeted in-app alerts and calm bundled email digests with deep links that land straight inside the right company and role.",
    layoutVariant: "hub",
    targetAudience: "All Finzola roles",
    searchIntent: "Finzola notification alerts and email digests",
    sourceRef: "Finzola Product Overview PDF p. 10",
    keyFacts: [
      { label: "In-App", value: "Instant Alerts" },
      { label: "Email Mode", value: "Instant or 10-Min Batch" },
      { label: "Links", value: "Direct to Role & Co." },
    ],
    overviewParagraphs: [
      "Busy approvers ignore tools that send fifty separate emails an hour. Finzola pairs instant in-app alerts with bundled email digests grouped cleanly per person, per company.",
      "Each company chooses whether team notifications dispatch instantly or batch every 10 minutes, while welcome, password, and account emails always send automatically.",
    ],
    capabilitiesTitle: "Notification System",
    capabilities: [
      "Role-aware event matrix across Submitted, Approved, Rejected, and Paid.",
      "Bundled email digests with company name, expense table, and Open buttons.",
      "Deep links landing directly into the right company and role.",
      "Urgency flags, countdown reminders, and forward-ready vendor payment proofs.",
    ],
    controlsParagraphs: [
      "Super Admins can customize system email subjects and HTML templates using built-in template variables.",
    ],
    walkthroughSteps: [
      { step: "Event Fires", detail: "Maker submits or Approver/Finance acts." },
      { step: "Match Matrix", detail: "Identify exact roles needing notification." },
      { step: "Bundle Digest", detail: "Group per person per company (instant or 10 min)." },
      { step: "Deep Link", detail: "Open button lands recipient straight on expense." },
    ],
    faqs: [
      {
        question: "Can each company choose between instant emails and 10-minute digests?",
        answer: "Yes. Each company selects in Settings whether team emails are sent instantly or batched every 10 minutes.",
      },
    ],
    relatedSlugs: ["/notifications/role-based-notification-event-matrix", "/notifications/bundled-email-digests", "/notifications/deep-email-links", "/notifications/urgency-flags-and-countdown-reminders"],
    visualKind: "digest",
  },
  {
    slug: "/notifications/role-based-notification-event-matrix",
    title: "Role-Based Notification Event Matrix",
    eyebrow: "Targeted Routing",
    h1: "Exact Notification Routing Across Maker, Approver, Finance & Org Admin",
    lead: "Verify precisely which role receives alerts on Expense Submitted, Approved / Auto-Approved, Rejected, and Paid events.",
    targetAudience: "Org Admins, Finance, and operations",
    searchIntent: "Finzola notification matrix by role",
    sourceRef: "Finzola Product Overview PDF p. 10",
    keyFacts: [
      { label: "Events", value: "4 Lifecycle Triggers" },
      { label: "Roles", value: "4 Company Roles" },
      { label: "Noise", value: "Zero Irrelevant CC" },
    ],
    overviewParagraphs: [
      "Finzola's event matrix ensures only the people who need to act or oversee receive updates at each stage, keeping Finance free from unapproved drafts and Makers focused on outcomes.",
    ],
    capabilitiesTitle: "Verified Event Matrix",
    capabilities: [
      "Expense submitted -> Notifies Approver and Org Admin.",
      "Approved / auto-approved -> Notifies Finance, Org Admin, and Maker.",
      "Rejected -> Notifies Org Admin and Maker.",
      "Paid -> Notifies Approver, Org Admin, and Maker.",
    ],
    controlsParagraphs: [
      "Event routing runs consistently across both instant in-app notifications and bundled email digests.",
    ],
    table: {
      headers: ["Event", "Approver", "Finance", "Org Admin", "Maker"],
      rows: [
        ["Expense submitted", "Yes", ", ", "Yes", ", "],
        ["Approved / auto-approved", ", ", "Yes", "Yes", "Yes"],
        ["Rejected", ", ", ", ", "Yes", "Yes"],
        ["Paid", "Yes", ", ", "Yes", "Yes"],
      ],
    },
    walkthroughSteps: [
      { step: "Submitted", detail: "Approver and Org Admin alerted." },
      { step: "Approved", detail: "Finance, Org Admin, and Maker alerted." },
      { step: "Rejected", detail: "Maker and Org Admin receive rejection reason." },
      { step: "Paid", detail: "Approver, Org Admin, and Maker receive confirmation." },
    ],
    faqs: [
      {
        question: "Why is the Approver notified when an expense is Paid?",
        answer: "So the person who authorized the spend closes the loop knowing the vendor has actually been paid.",
      },
    ],
    relatedSlugs: ["/notifications", "/notifications/bundled-email-digests", "/notifications/expense-submitted-alerts"],
    visualKind: "digest",
  },
  {
    slug: "/notifications/expense-submitted-alerts",
    title: "Expense Submitted Alerts",
    eyebrow: "Stage 1 Alert",
    h1: "Notify the Chosen Approver & Org Admin Immediately on Submission",
    lead: "Trigger clean in-app and digest updates whenever a Maker submits a bill requiring review.",
    targetAudience: "Approvers and Org Admins",
    searchIntent: "Expense submission notifications in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 10",
    keyFacts: [
      { label: "Trigger", value: "Expense Submitted" },
      { label: "Recipients", value: "Approver & Org Admin" },
      { label: "Action", value: "Open Button -> Review" },
    ],
    overviewParagraphs: [
      "As soon as a Maker completes the review screen on /expenses/new (for bills requiring manual sign-off), Finzola alerts the chosen Approver and company Org Admin.",
    ],
    capabilitiesTitle: "Alert Contents",
    capabilities: [
      "Company name header so multi-entity reviewers know which company needs action.",
      "Summary row in digest table with vendor and amount.",
      "Direct Open button landing right inside the Approver queue.",
    ],
    controlsParagraphs: [
      "Auto-approved items skip this alert and fire the Approved/Auto-approved notification to Finance instead.",
    ],
    walkthroughSteps: [
      { step: "Maker Submits", detail: "Pick approver and confirm review screen." },
      { step: "Event Logged", detail: "Finzola queues alert for Approver & Org Admin." },
      { step: "Click Open", detail: "Approver lands on single-screen details." },
      { step: "Decide Fast", detail: "Approve or reject with reason." },
    ],
    faqs: [
      {
        question: "Does Finance receive alerts for unapproved submissions?",
        answer: "No. Finance is only notified once an expense is approved or auto-approved.",
      },
    ],
    relatedSlugs: ["/notifications/role-based-notification-event-matrix", "/approvals/single-screen-approval"],
    visualKind: "digest",
  },
  {
    slug: "/notifications/approved-and-auto-approved-alerts",
    title: "Approved & Auto-Approved Alerts",
    eyebrow: "Stage 2 Alert",
    h1: "Keep Finance, Makers & Org Admins Synchronized on Approvals",
    lead: "Dispatch clear updates the moment a bill is manually approved or fast-tracked by auto-approval.",
    targetAudience: "Finance, Makers, and Org Admins",
    searchIntent: "Approval and auto-approval alerts in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 10",
    keyFacts: [
      { label: "Trigger", value: "Approved / Auto-Approved" },
      { label: "Recipients", value: "Finance, Org Admin, Maker" },
      { label: "Next Step", value: "Payment Queue" },
    ],
    overviewParagraphs: [
      "Whether an Approver signs off manually or Finzola auto-approves within personal spend limits, Finance learns immediately that a verified bill is awaiting payout.",
    ],
    capabilitiesTitle: "Handoff Clarity",
    capabilities: [
      "Notifies assigned Finance user to initiate settlement.",
      "Confirms progress back to Maker automatically.",
      "Provides Org Admin ongoing visibility across company approvals.",
    ],
    controlsParagraphs: [
      "Every email row's Open link places Finance directly in the target company's payment context.",
    ],
    walkthroughSteps: [
      { step: "Approve Bill", detail: "Manual sign-off or within-limit auto-approval." },
      { step: "Notify Trio", detail: "Alert Finance, Org Admin, and Maker." },
      { step: "Open Queue", detail: "Finance clicks Open link straight to /finance." },
      { step: "Settle Payout", detail: "Pay net amount and attach receipt." },
    ],
    faqs: [
      {
        question: "Are Makers notified when their expense is auto-approved?",
        answer: "Yes. Both manual approvals and auto-approvals notify Finance, Org Admin, and Maker.",
      },
    ],
    relatedSlugs: ["/approvals/auto-approval-within-limits", "/payments/awaiting-payment-queue"],
    visualKind: "approval",
  },
  {
    slug: "/notifications/rejection-alerts-with-written-reasons",
    title: "Rejection Alerts With Written Reasons",
    eyebrow: "Exception Alert",
    h1: "Deliver Clear Rejection Reasons Straight to Makers & Org Admins",
    lead: "Ensure declined submissions never sit silently unnoticed, deliver required reasons immediately so Makers fix and resubmit.",
    targetAudience: "Makers and Org Admins",
    searchIntent: "Expense rejection email alerts in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 6-7, 10",
    keyFacts: [
      { label: "Recipients", value: "Maker & Org Admin" },
      { label: "Includes", value: "Written Rejection Reason" },
      { label: "Resubmission", value: "Duplicate Safe" },
    ],
    overviewParagraphs: [
      "Both Approvers and Finance can reject an expense, and both must state a reason. Finzola routes that explanation straight to the Maker and Org Admin.",
    ],
    capabilitiesTitle: "Why Rejection Alerts Matter",
    capabilities: [
      "Maker gets exact reason (missing GSTIN, wrong TDS code, etc.).",
      "Org Admin sees exception trends across the company.",
      "Speeds up clean resubmission without duplicate lockouts.",
    ],
    controlsParagraphs: [
      "Rejection remarks stay permanently logged on the declined expense record.",
    ],
    walkthroughSteps: [
      { step: "Enter Rejection Reason", detail: "Approver or Finance declines with note." },
      { step: "Alert Maker & Admin", detail: "Reason dispatches in alert/digest." },
      { step: "Review Note", detail: "Maker sees exact correction needed." },
      { step: "Resubmit Fixed Bill", detail: "Upload clean bill without duplicate block." },
    ],
    faqs: [
      {
        question: "Who receives notifications when an expense is rejected?",
        answer: "According to Finzola's event matrix, the Org Admin and Maker receive rejection notifications.",
      },
    ],
    relatedSlugs: ["/approvals/required-rejection-reasons", "/capture/resubmitting-rejected-expenses-cleanly"],
    visualKind: "digest",
  },
  {
    slug: "/notifications/payment-confirmation-alerts",
    title: "Payment Confirmation Alerts",
    eyebrow: "Settlement Alert",
    h1: "Confirm Completed Payments to Approvers, Makers & Org Admins",
    lead: "Close the loop across the whole workflow once Finance records the transaction reference, date, and proof receipt.",
    targetAudience: "Makers, Approvers, and Org Admins",
    searchIntent: "Expense payment confirmation notifications in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 10",
    keyFacts: [
      { label: "Trigger", value: "Marked Paid by Finance" },
      { label: "Recipients", value: "Approver, Org Admin, Maker" },
      { label: "Attachments", value: "Invoice & Proof Links" },
    ],
    overviewParagraphs: [
      "When Finance completes settlement, Approver, Org Admin, and Maker all receive confirmation including payment details and access to proof.",
    ],
    capabilitiesTitle: "Confirmation Details",
    capabilities: [
      "Carries transaction reference number and actual payment date.",
      "Links directly to original invoice and attached payment proof.",
      "Ready for Finance or Maker to forward straight to the supplier.",
    ],
    controlsParagraphs: [
      "Marks the formal completion of the Submit -> Approve -> Pay -> Report lifecycle.",
    ],
    walkthroughSteps: [
      { step: "Finance Marks Paid", detail: "Enter ref, date, and upload bank proof." },
      { step: "Trigger Paid Alerts", detail: "Notify Approver, Org Admin, and Maker." },
      { step: "Verify Proof Link", detail: "Access receipt anytime from email or ledger." },
      { step: "Forward to Vendor", detail: "Share proof confirmation cleanly." },
    ],
    faqs: [
      {
        question: "Does a paid confirmation email include the invoice link as well as proof?",
        answer: "Yes. Payment confirmation emails include the transaction reference, payment date, and links to both the invoice and proof.",
      },
    ],
    relatedSlugs: ["/notifications/vendor-ready-payment-proof-emails", "/payments/payment-proof-emails-for-vendors"],
    visualKind: "digest",
  },
  {
    slug: "/notifications/bundled-email-digests",
    title: "Bundled Email Digests",
    eyebrow: "Calm Inbox Design",
    h1: "Combine Multiple Updates Into One Clean Digest Per Person, Per Company",
    lead: "Keep inboxes calm when teams submit or approve batches of invoices, Finzola combines recent updates into one structured table email.",
    targetAudience: "All Finzola users",
    searchIntent: "How Finzola email digests reduce inbox clutter",
    sourceRef: "Finzola Product Overview PDF p. 10",
    keyFacts: [
      { label: "Grouping", value: "Per Person, Per Company" },
      { label: "Layout", value: "Company + Table + Open" },
      { label: "Batch Window", value: "10 Minutes (or Instant)" },
    ],
    overviewParagraphs: [
      "If a Maker uploads twelve travel receipts in five minutes, an Approver shouldn't get twelve separate emails. Finzola bundles updates into one email per person, per company.",
    ],
    capabilitiesTitle: "Digest Structure",
    capabilities: [
      "Clear company name header so multi-company users stay oriented.",
      "Clean summary table listing every updated expense.",
      "Direct Open button on every row inside the table.",
    ],
    controlsParagraphs: [
      "Companies configure instant vs. 10-minute batching inside Settings.",
    ],
    walkthroughSteps: [
      { step: "Events Occur", detail: "Multiple invoices submitted or approved." },
      { step: "Batch Window", detail: "Collect updates over 10-minute window." },
      { step: "Send One Digest", detail: "Deliver clean table email per person, per company." },
      { step: "Act via Open", detail: "Jump directly to any row with one click." },
    ],
    faqs: [
      {
        question: "Does a digest mix updates from two different companies into one email?",
        answer: "No. Updates are combined into one email per person, per company, carrying the company name explicitly.",
      },
    ],
    relatedSlugs: ["/notifications/instant-vs-10-minute-batched-email-settings", "/notifications/deep-email-links"],
    visualKind: "digest",
  },
  {
    slug: "/notifications/instant-vs-10-minute-batched-email-settings",
    title: "Instant Vs. 10-Minute Batched Email Settings",
    eyebrow: "Company Preference",
    h1: "Choose Instant Alerts or 10-Minute Email Batches Per Company",
    lead: "Give low-volume companies instant email alerts while letting high-volume teams switch to calm 10-minute digests.",
    targetAudience: "Org Admins",
    searchIntent: "Configure instant vs 10 minute batched emails in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 10",
    keyFacts: [
      { label: "Option A", value: "Instant" },
      { label: "Option B", value: "10-Minute Batch" },
      { label: "Always Instant", value: "Welcome & Security" },
    ],
    overviewParagraphs: [
      "Each company in Finzola chooses independently whether team notifications dispatch immediately or batch every 10 minutes. Welcome, password reset, and account emails always send automatically right away.",
    ],
    capabilitiesTitle: "Schedule Control",
    capabilities: [
      "Configured per company inside /settings.",
      "In-app alerts remain instant under both email settings.",
      "Account security, welcome, and password emails bypass batching automatically.",
    ],
    controlsParagraphs: [
      "Prevents critical OTP password resets from ever waiting in a 10-minute queue.",
    ],
    walkthroughSteps: [
      { step: "Open /settings", detail: "Access Notification Settings as Org Admin." },
      { step: "Pick Mode", detail: "Select Instant or Batched every 10 minutes." },
      { step: "Save", detail: "Applies across company team emails immediately." },
      { step: "Keep OTP Instant", detail: "Security emails always send automatically." },
    ],
    faqs: [
      {
        question: "Are in-app alerts delayed if a company picks 10-minute email batching?",
        answer: "No. In-app alerts are always instant; only team digest emails batch every 10 minutes.",
      },
    ],
    relatedSlugs: ["/notifications/bundled-email-digests", "/platform/company-settings-panel", "/notifications/automated-welcome-password-and-account-emails"],
    visualKind: "digest",
  },
  {
    slug: "/notifications/deep-email-links",
    title: "Deep Email Links",
    eyebrow: "Zero-Friction Navigation",
    h1: "Click Any Expense Link & Land in the Exact Company & Role",
    lead: "Stop picking workspaces or searching invoice numbers after clicking an email, Finzola routes deep links straight to the target record.",
    targetAudience: "Multi-company Approvers, Finance, and Makers",
    searchIntent: "Finzola email deep links into exact company and role",
    sourceRef: "Finzola Product Overview PDF pp. 4, 10",
    keyFacts: [
      { label: "Button", value: "Open on Every Row" },
      { label: "Context", value: "Company + Role Aware" },
      { label: "Result", value: "Zero Workspace Picking" },
    ],
    overviewParagraphs: [
      "Multi-company users often hold Approver rights in one entity and Maker rights in another. Every Open link in a Finzola digest already knows which company and role it belongs to.",
    ],
    capabilitiesTitle: "Deep-Link Precision",
    capabilities: [
      "Opens the exact expense detail or review screen directly.",
      "Switches active company and role automatically if needed.",
      "Protected behind active authentication and database membership checks.",
    ],
    controlsParagraphs: [
      "Unauthorized users cannot open deep links for companies or roles they do not hold.",
    ],
    walkthroughSteps: [
      { step: "Open Digest Email", detail: "See expense table for the specific company." },
      { step: "Click Open", detail: "Select row's Open button." },
      { step: "Auto-Land", detail: "Sign in directly into right company & role." },
      { step: "Take Action", detail: "Approve, reject, or mark paid immediately." },
    ],
    faqs: [
      {
        question: "Do deep links bypass authentication?",
        answer: "No. Users must authenticate with their verified Finzola login, and server permissions verify access.",
      },
    ],
    relatedSlugs: ["/roles/email-deep-links-into-role-and-company", "/platform/workspace-switcher"],
    visualKind: "workspace",
  },
  {
    slug: "/notifications/urgency-flags-and-countdown-reminders",
    title: "Urgency Flags & Countdown Reminders",
    eyebrow: "SLA & Escalation",
    h1: "Mark Urgent Expenses & Track Countdown Nudges",
    lead: "Keep critical bills moving with urgency flags, reminder schedules, live nudge countdowns, and Finance queue highlighting.",
    targetAudience: "Makers, Approvers, and Finance",
    searchIntent: "Set expense reminders and urgent flags in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 7, 10",
    keyFacts: [
      { label: "Urgent", value: "Highlighted in Finance" },
      { label: "Timer", value: "Next Nudge Countdown" },
      { label: "Purpose", value: "Prevent Missed Due Dates" },
    ],
    overviewParagraphs: [
      "When a vendor cut-off looms, Makers can mark the expense urgent and set reminders. A visible countdown shows when the next nudge goes out, and urgent bills highlight for Finance.",
    ],
    capabilitiesTitle: "Reminder Mechanics",
    capabilities: [
      "Toggle urgent priority on time-critical expenses.",
      "Configure reminder nudges with visible countdown indicator.",
      "Highlights urgent items directly inside Finance's payment queue.",
    ],
    controlsParagraphs: [
      "Reminders stop automatically once the expense progresses or settles.",
    ],
    walkthroughSteps: [
      { step: "Flag Urgent", detail: "Mark urgent priority and enable reminders." },
      { step: "Watch Countdown", detail: "See timer until next automated nudge." },
      { step: "Approver Acts", detail: "Approver reviews urgent item promptly." },
      { step: "Finance Settles", detail: "Spot highlight in queue and pay." },
    ],
    faqs: [
      {
        question: "Can users see when the next reminder will fire?",
        answer: "Yes. Finzola displays a live countdown showing when the next nudge goes out.",
      },
    ],
    relatedSlugs: ["/capture/marking-expenses-urgent-and-setting-reminders", "/payments/urgent-expense-highlighting-in-queue"],
    visualKind: "digest",
  },
  {
    slug: "/notifications/vendor-ready-payment-proof-emails",
    title: "Vendor-Ready Payment Proof Emails",
    eyebrow: "Remittance Sharing",
    h1: "Payment Confirmation Emails Ready to Forward Straight to Vendors",
    lead: "Receive transaction reference, payment date, invoice link, and payment proof link bundled cleanly on every completed payout.",
    targetAudience: "Finance and vendor relations",
    searchIntent: "Forward Finzola payment confirmation emails to vendors",
    sourceRef: "Finzola Product Overview PDF p. 10",
    keyFacts: [
      { label: "Includes", value: "Ref, Date, Invoice, Proof" },
      { label: "Workflow", value: "Ready to Forward" },
      { label: "Trigger", value: "On Payment Recorded" },
    ],
    overviewParagraphs: [
      "Answering supplier payment inquiries takes seconds when every payment confirmation email already packages the transaction reference, payment date, invoice link, and proof receipt link.",
    ],
    capabilitiesTitle: "Included Remittance Pack",
    capabilities: [
      "Exact UTR / IBAN / UPI transaction reference.",
      "Recorded settlement payment date.",
      "Direct links to original invoice and uploaded proof.",
    ],
    controlsParagraphs: [
      "Matches the exact record archived inside Finance's Paid tab.",
    ],
    walkthroughSteps: [
      { step: "Finance Logs Payment", detail: "Save ref, date, and bank receipt." },
      { step: "Receive Confirmation", detail: "Email arrives with complete links." },
      { step: "Forward to Vendor", detail: "Send to vendor billing contact." },
      { step: "Close Inquiry", detail: "Supplier verifies settlement immediately." },
    ],
    faqs: [
      {
        question: "Where do we store the vendor's billing email for forwarding proofs?",
        answer: "Inside each vendor's record in /vendors (billing address, contact person, email, and phone).",
      },
    ],
    relatedSlugs: ["/payments/payment-proof-emails-for-vendors", "/payments/attaching-payment-proof", "/vendors/vendor-contact-person-email-and-phone"],
    visualKind: "digest",
  },
  {
    slug: "/notifications/automated-welcome-password-and-account-emails",
    title: "Automated Welcome, Password & Account Emails",
    eyebrow: "Lifecycle & Security Emails",
    h1: "Instant Automatic Delivery for Welcome, OTP & Password Emails",
    lead: "Account onboarding, organization approval decisions, one-time reset codes, and password change confirmations always send immediately.",
    targetAudience: "All users, Org Admins, and Super Admins",
    searchIntent: "Account and security emails in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 10-11, 13",
    keyFacts: [
      { label: "Delivery", value: "Always Automatic" },
      { label: "OTP Reset", value: "Email One-Time Code" },
      { label: "Password Change", value: "Email Confirmed" },
    ],
    overviewParagraphs: [
      "Even when a company enables 10-minute batching for team expense digests, security and onboarding emails dispatch automatically without delay.",
    ],
    capabilitiesTitle: "Automatic System Emails",
    capabilities: [
      "Welcome and user invitation emails.",
      "Organization registration approval or rejection notices.",
      "One-time code (OTP) password reset messages.",
      "Password change confirmation alerts.",
    ],
    controlsParagraphs: [
      "Delivered reliably through the Super Admin's configured email service provider or SMTP setup.",
    ],
    walkthroughSteps: [
      { step: "Trigger Security Event", detail: "Request OTP reset or update password." },
      { step: "Bypass Digest Batch", detail: "System dispatches immediately." },
      { step: "Verify Identity", detail: "Confirm OTP or review change notice." },
      { step: "Log Event", detail: "Audit record saved in activity logs." },
    ],
    faqs: [
      {
        question: "Do welcome and password emails wait for the 10-minute digest window?",
        answer: "No. Welcome, password, and account emails are sent automatically regardless of digest batching.",
      },
    ],
    relatedSlugs: ["/trust-and-security/otp-and-account-security", "/notifications/instant-vs-10-minute-batched-email-settings", "/integrations/super-admin-email-templates-editor"],
    visualKind: "security",
  },
  {
    slug: "/notifications/instant-in-app-alerts",
    title: "Instant In-App Alerts",
    eyebrow: "Live Workspace Feedback",
    h1: "Instant In-App Alerts While You Work Inside Finzola",
    lead: "See immediate notifications inside the workspace whenever expenses move, get rejected, or need your approval or payout.",
    targetAudience: "Active Makers, Approvers, and Finance",
    searchIntent: "In-app notifications inside Finzola",
    sourceRef: "Finzola Product Overview PDF p. 10",
    keyFacts: [
      { label: "Timing", value: "Instant" },
      { label: "Paired With", value: "Bundled Email Digests" },
      { label: "Scope", value: "Role & Company" },
    ],
    overviewParagraphs: [
      "While email digests protect your inbox from noise, in-app alerts keep active users updated the second an action occurs.",
    ],
    capabilitiesTitle: "In-App Highlights",
    capabilities: [
      "Immediate feedback across desktop browser and installed PWA.",
      "Scoped accurately to the user's company and role permissions.",
      "Works alongside bundled email digests for complete coverage.",
    ],
    controlsParagraphs: [
      "Never leaks alerts across isolated company boundaries.",
    ],
    walkthroughSteps: [
      { step: "Action Occurs", detail: "Expense submitted, approved, rejected, or paid." },
      { step: "In-App Updates", detail: "Instant alert reflects in active session." },
      { step: "Email Follows", detail: "Digest delivers according to company schedule." },
      { step: "Inspect Record", detail: "Jump straight to expense details." },
    ],
    faqs: [
      {
        question: "Are in-app alerts instant even when email digests are batched?",
        answer: "Yes. In-app alerts are always instant; emails can be instant or batched every 10 minutes.",
      },
    ],
    relatedSlugs: ["/notifications", "/notifications/bundled-email-digests", "/platform/installable-pwa-and-multi-device-experience"],
    visualKind: "digest",
  },
  {
    slug: "/notifications/editable-system-email-templates",
    title: "Editable System Email Templates",
    eyebrow: "Super Admin Customization",
    h1: "Customize Email Subjects & HTML Templates With Live Variables",
    lead: "Super Admins edit system email subjects and HTML layouts directly in the console using listed dynamic template variables.",
    targetAudience: "Super Admins and brand administrators",
    searchIntent: "Customize system email templates in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 11",
    keyFacts: [
      { label: "Role", value: "Super Admin" },
      { label: "Editable", value: "Subject & HTML" },
      { label: "Support", value: "Listed Variables" },
    ],
    overviewParagraphs: [
      "Multi-company groups often want consistent corporate tone, localized instructions, or custom footers inside system emails. Finzola lets Super Admins edit system email subjects and HTML directly.",
    ],
    capabilitiesTitle: "Template Editor Capabilities",
    capabilities: [
      "Edit both subject line and full HTML body per system email template.",
      "Displays available dynamic variables clearly for each template.",
      "Applies cleanly across SMTP or configured email provider delivery.",
    ],
    controlsParagraphs: [
      "Template editing is restricted strictly to Super Admins inside Platform Administration.",
    ],
    walkthroughSteps: [
      { step: "Open Email Templates", detail: "Access templates in Super Admin console." },
      { step: "Review Variables", detail: "Check listed placeholder variables for the template." },
      { step: "Edit Subject & HTML", detail: "Tailor wording and formatting." },
      { step: "Save & Test", detail: "Verify delivery via configured email provider." },
    ],
    faqs: [
      {
        question: "Does Finzola show which variables are available for each email template?",
        answer: "Yes. The Super Admin template editor lists the available variables for each specific template.",
      },
    ],
    relatedSlugs: ["/integrations/super-admin-email-templates-editor", "/integrations/smtp-and-cloud-storage", "/platform/super-admin-console"],
    visualKind: "digest",
  },
  {
    slug: "/notifications/organization-registration-status-emails",
    title: "Organization Registration Status Emails",
    eyebrow: "Onboarding Alerts",
    h1: "Automatic Applicant Emails on Organization Approval or Rejection",
    lead: "Keep prospective Org Admins informed cleanly the moment a Super Admin approves or rejects an onboarding request.",
    targetAudience: "New organizations and Super Admins",
    searchIntent: "Organization approval email notification in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 11; finzola.com/register",
    keyFacts: [
      { label: "Trigger", value: "Super Admin Decision" },
      { label: "Outcomes", value: "Approved or Rejected" },
      { label: "Recipient", value: "Applicant Admin Email" },
    ],
    overviewParagraphs: [
      "When a company submits /register, the applicant receives automated confirmation once the Super Admin reviews and approves or rejects the request.",
    ],
    capabilitiesTitle: "Onboarding Communication",
    capabilities: [
      "Instant confirmation screen upon form submission.",
      "Super Admin decision triggers automatic email either way.",
      "Approved organizations activate immediately for login at /login.",
    ],
    controlsParagraphs: [
      "Maintains clear onboarding communication without manual follow-up emails.",
    ],
    walkthroughSteps: [
      { step: "Submit Registration", detail: "Complete 2-step form at /register." },
      { step: "Super Admin Reviews", detail: "Inspect request in /super-admin/organization-requests." },
      { step: "Approve or Reject", detail: "Record decision in console." },
      { step: "Applicant Emailed", detail: "Automatic activation or decision email sent." },
    ],
    faqs: [
      {
        question: "Will an applicant receive an email if their organization request is rejected?",
        answer: "Yes. The Super Admin approves or rejects each request, and the applicant is emailed either way.",
      },
    ],
    relatedSlugs: ["/register-organization", "/about-us/organization-onboarding-overview", "/integrations/super-admin-onboarding"],
    visualKind: "workspace",
  },
];

export const NOTIFICATIONS_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("notifications", t)
);

