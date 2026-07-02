# NABCB Accreditation Portal — Enhancement Prototype

Clickable, functional prototype prepared for **Tender ref. QCI/IT/0626/536 — Enhancement of the NABCB Portal** (Quality Council of India). Prepared by **Webority Technologies**.

## How to run
Just open **`index.html`** in any modern browser (Chrome / Edge). No server, no build, no internet required — everything is self-contained (custom CSS, inline SVG icons, vanilla JS, mock data).

- On the login screen, **pick any of the 8 roles** to explore that stakeholder's view.
- **User management** (create users, assign roles, activate/deactivate) is available only to the **System Administrator** role.
- Click the **user menu** (top-right avatar) for **My Profile**, **Switch Role**, and **Log out**.
- Use the **role switcher** (top-right) to change active role at any time.
- The **chatbot** (bottom-right) is the internal team discussion module.
- Deep-link directly to a role/screen, e.g. `index.html?role=finance#/finance`.

## Scope coverage (RFP §IV mapped to screens)
| RFP area | Where in prototype |
|---|---|
| a. UI / navigation / terminology | Breadcrumbs, return-to-dashboard, renamed labels throughout |
| b. Dashboard, Accredited List, certificates | Dashboards · **Accredited List** (5 scheme-wise counters) · pending-by-role · **Certificate** |
| c. Roles, access, workflow | **Roles & Workflow**, **User Management** (admin only), role-switcher, audit log |
| d. Application form, CAB profile, annexures | **Application detail** (form/annexures/findings/payment tabs) · **CAB Profile** |
| e. Payment / scrutiny / registration flexibility | Applications + **payment bypass** (not blocking), traceability retained |
| f. Accreditation Process / Event mgmt | **Create Accreditation Process** (renamed, optional dates, Process Mode) |
| g. Assessment team, availability, man-day, monitoring | **Assessment Team & Man-Days** (availability, auto man-day, monitoring) |
| h. Findings / NC / Concern / Observation | **Findings** (duplicate checks, creator, withdraw + audit) |
| i. Recommendation | **Recommendation** (Draft → route, Initial/RA/Scope-Ext formats, TNR preview) |
| j. Agenda / ACM / MOM / decision | **Agenda · ACM · MOM** (selection, full/partial approval, recipient mapping) |
| k. Email / notification / recipient | **Notifications** (configurable templates, TO/CC mapping) |
| l. Messenger / collaboration | **Discussions** + floating chatbot (role-restricted, history) |
| m. Finance, invoice, payment, ledger | **Finance Console** (pending/completed, payment tracker, short-payment, bank bypass, fee tables) · **CAB Ledger** · **Payment Tracker** |
| §5 Security · §2 Audit | **Audit Log** (role-switch, user management, bypass, withdraw, man-day, approvals) |
| §9 Internal team chatbot | Chatbot widget + Discussions page |

## Files
```
index.html                login + app shell
assets/css/style.css      design system
assets/js/data.js         mock data + icon set
assets/js/app.js          router, role logic, all views, interactions
```

> Indicative prototype for evaluation. Visuals & data are illustrative; the production build targets the existing PHP/CodeIgniter + MySQL (LAMP) stack as per the RFP.
