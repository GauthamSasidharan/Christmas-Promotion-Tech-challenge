# Christmas Tech Challenge - Flask Application

A 5-question timed quiz that lights up a Christmas tree, captures a lead (name, qualification, phone),
lets the player pick a department and reveals a Christmas offer. Winner of a surprise gift
(worth Rs 3000) is declared on 30th December.

## Folder structure

    christmas_tech_campaign/
      app.py
      requirements.txt
      templates/   base, index, quiz, tree, phone, departments, offer, admin (.html)
      static/css/style.css
      static/js/script.js

## Run

    python -m venv venv
    venv\Scripts\activate        (Windows)   |   source venv/bin/activate   (Mac/Linux)
    pip install -r requirements.txt
    python app.py

Open http://127.0.0.1:5000

## Offers (fixed by score)

| Score | Offer |
|-------|-------|
| 0-1   | FREE WORKSHOP |
| 2     | 10% OFF |
| 3-4   | 15% OFF |
| 5     | 20% OFF |

Change these in `OFFER_RULES` in app.py. The gift value and draw date are `GIFT_VALUE` and `DRAW_DATE`.

## Admin

http://127.0.0.1:5000/admin is password protected (HTTP Basic).
Default login for local testing: admin / christmas123.
Set these before going live:

    APP_ENV=production
    SECRET_KEY=<long random string>
    ADMIN_USER=<name>
    ADMIN_PASSWORD=<strong password>
    SITE_URL=https://your-site-address

Leads are stored in `christmas_campaign.db` (a new file, separate from the Diwali database).
Add `christmas_campaign.db` to .gitignore.

## Before going live
- Use HTTPS, and consider PostgreSQL for heavy traffic.
- Review the consent wording and publish offer terms/validity.
- Add your institution logo.
