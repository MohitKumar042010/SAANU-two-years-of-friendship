# SAANU — TWO YEARS OF US ♡ — FINAL VERSION

This is the final upgraded interactive friendship gift.

## 1. Your photos

Put your photos in:
assets/photos/

Use these filenames, or edit the paths in index.html:

photo-letter.jpg
photo-01.jpg
photo-02.jpg
photo-03.jpg
photo-04.jpg
photo-05.jpg
photo-traits.jpg
photo-card-01.jpg
photo-card-02.jpg
photo-card-03.jpg
photo-card-04.jpg
photo-final.jpg

The slideshow has 5 photos and automatically changes every 5 seconds.
It also has arrows and mobile swipe support.

The words below the slideshow photos are controlled at the top of script.js in the `slides` array.

## 2. Your music

Put your own MP3 at:

assets/music.mp3

The music starts after the user taps the opening button. The floating music button pauses/plays it.

## 3. The visual quiz

The quiz now uses original small illustrated cards for the options. You do not need to find pictures for the options.

The fourth coffee option means:
"Surprise me" = she doesn't have one fixed favourite and is happy for you to choose.

You can change any option text in the `questions` array in script.js.

## 4. Her responses on YOUR phone

Follow SETUP_ONLINE.md.

The short version:
Google Sheet → Apps Script → deploy as Web app → copy /exec URL → paste into `CONFIG.onlineEndpoint` in script.js.

Then every completed quiz is sent to the Sheet.

Open the same Google Sheet in the Google Sheets app on your phone.

## 5. Local history

The "Adii's notes" button shows results saved on the browser where the game is being played.

This is separate from the online Google Sheet.

## 6. Run the website

Open index.html in a browser. For the most reliable music/local-file behavior, you can also serve the folder with a small local web server.
