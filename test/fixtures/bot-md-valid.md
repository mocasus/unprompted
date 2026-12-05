# Studio booking bot — BOT.md

## 1. Product

- One job: book a recording room and pay the deposit in Stars.
- Success metric: confirmed bookings per week with no staff message.
- Non-goal: this bot does not sell equipment or run support threads.

## 2. Roles

| Role | Can | Cannot |
| --- | --- | --- |
| Visitor | browse rooms, start checkout | see other orders |
| Customer | pay, reschedule, cancel 24h ahead | refund |
| Admin | refund, inspect orders, broadcast | impersonate users |

## 3. Command surface

| Command | Description | Roles |
| --- | --- | --- |
| /start | Open the menu and the next available slot | all |
| /orders | List recent bookings with status | customer, admin |
| /help | Show navigation and the support contact | all |

## 4. Screen inventory

| Screen | Job | Entry | Exit | States |
| --- | --- | --- | --- | --- |
| Menu | Route to rooms or orders | /start, Home | Rooms, Orders | loading, error |
| Rooms | Pick a slot | Menu | Room, Back | loading, empty, error |
| Checkout | Pay the deposit | Room | Paid, Cancel | pending, paid, failed |

## 5. Keyboard map

| Screen | Row | Label | callback_data | Bytes |
| --- | --- | --- | --- | --- |
| Menu | 1 | Rooms | menu:rooms | 10 |
| Menu | 2 | My orders | orders:list:0 | 13 |
| Rooms | 1 | Confirm | pay:start:42 | 12 |
| Rooms | 2 | Back | menu:home | 9 |

## 6. Callback namespace

| Namespace | Actions | Payload |
| --- | --- | --- |
| menu | rooms, home | none |
| orders | list, open | page index |
| pay | start, check | slot id |

## 7. State machine

idle -> menu -> rooms -> checkout -> paid or failed -> menu.

## 8. Data model

- user(telegram_id pk, locale, created_at)
- order(id pk, user_id, state, amount_xtr, charge_id unique)

## 9. Failure modes

| Failure | Screen copy | Recovery |
| --- | --- | --- |
| Slot taken | That slot was just taken. Pick another time. | back to Rooms |
| Payment abandoned | Checkout closed. Your slot is held for ten minutes. | reopen Checkout |
| Stale button | This menu is out of date. Reopening the current one. | edit to Menu |

## 10. Rich content

| Where | Blocks | Fallback |
| --- | --- | --- |
| Receipt | section heading, table, footer | HTML sendMessage |

## 11. Mini App

- Launch: inline button with an HTTPS web_app URL.
- Auth: initData verified server-side with HMAC-SHA256 and auth_date under 24h.
- Theme: CSS variables from themeParams, safe-area insets respected.
- Primary action: MainButton disabled while submitting.

## 12. Monetization

- Product: studio hour, 120 XTR, deposit 40 XTR.
- Refund rule: full refund 24h before the slot.
- The charge ID is stored once and used as the idempotency key.

## 13. Evidence

- Keyboard matrix screenshots at 320, 768, and 1440.
- Callback table exported and byte-checked.
- Telegram audit output pasted into the pull request.
