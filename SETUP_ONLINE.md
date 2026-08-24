# FINAL ONLINE RESPONSE SETUP — Google Sheets

This is the only part you need to do if you want to see Saanu's quiz answers on YOUR phone.

## What happens

Saanu's phone:
`she finishes quiz`
        ↓
the webpage sends the answers
        ↓
Google Apps Script receives them
        ↓
your Google Sheet stores them
        ↓
you open the same Google Sheet on YOUR phone

You do NOT need her phone to be connected to yours.

## Step 1 — Make the private Google Sheet

Create a Google Sheet in your Google account.
Give it a name such as:

Saanu — Secret Bestie Research

Keep this Sheet private to your Google account unless you intentionally want to share it.

## Step 2 — Add the Apps Script

In the Sheet:
Extensions → Apps Script

Delete the starter code and paste everything from `Code.gs`.

Save.

## Step 3 — Deploy

In Apps Script:
Deploy → New deployment

For deployment type, choose:
Web app

Use:
- Execute as: Me
- Who has access: Anyone

Then click Deploy.

Google may ask you to authorize the script. Follow Google's authorization prompts.

Copy the Web app URL ending in `/exec`.

## Step 4 — Put the URL into the webpage

Open `script.js`.

At the very top you will see:

onlineEndpoint:"",

Change it to:

onlineEndpoint:"PASTE-YOUR-WEB-APP-URL-HERE",

Example:

onlineEndpoint:"https://script.google.com/macros/s/XXXXXXXX/exec",

Save.

## Step 5 — Test before giving it to Saanu

Play through the quiz yourself once.

Open your Google Sheet.

You should see a new row containing:
- received time
- played time
- each question
- the selected answer

If it appears, you're done.

## Step 6 — See responses on your phone

Install/open the Google Sheets app on YOUR phone.

Sign into the same Google account that owns the Sheet.

Open:
Saanu — Secret Bestie Research

Whenever she completes the game, refresh the Sheet and the new result should be there.

### Important distinction

The "Adii's notes" button inside the webpage shows local browser history.

The Google Sheet is the part that lets YOU see results remotely from your own phone.

## If the Sheet stays empty

Check these in order:
1. The Web app URL was pasted correctly into `onlineEndpoint`.
2. You used the `/exec` URL, not an `/dev` URL.
3. The deployment is still active.
4. You tested the quiz by actually reaching the final screen.
5. The Apps Script deployment has access set to Anyone.
6. If you changed Code.gs later, create a new deployment version or update the existing deployment.

## Privacy

The webpage sends quiz answers only. It does not upload her photos or your music file.

The Google Sheet should be kept private. Anyone who can access the deployed endpoint could potentially submit data to it, so don't put passwords, private messages, or sensitive information into the quiz.
