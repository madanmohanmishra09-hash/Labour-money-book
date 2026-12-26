# Labour Money Book

A simple, large-button app to record money taken by labourers working in two groups.
Made to be easy for senior citizens.

## Features
- Add as many groups (work places) as needed, up to 40; rename them; remove empty ones
- Calendar showing every working day, with that day's entries and report
- Colourful PDF file or picture for WhatsApp, or a text message
- Three steps to add: group → name → money. Date and time are added automatically
- Total of each group and grand total on top, total of each labourer on their row
- Cumulative (running) total after every entry, kept separately for each group
- Tap a name instead of typing it again; voice typing where the phone supports it
- Quick money buttons (+50 +100 +200 +500 +1000), amount shown in words
- Confirmation for ₹10,000 or more, Undo after save or delete
- Today / last 7 days / this month / all
- WhatsApp report, Excel (CSV), print or PDF, backup and restore
- English, हिन्दी, ଓଡ଼ିଆ, with A− and A+ text size buttons
- Works offline and installs like an app

## Put it on GitHub Pages
1. Unzip the file.
2. On github.com create a new repository (for example `labour-book`), set to Public.
3. Choose **uploading an existing file**, drag in all the files from inside the folder, and press **Commit changes**.
4. Open **Settings → Pages**. Under *Branch* choose `main` and `/ (root)`, then **Save**.
5. After a minute or two open `https://YOUR-USERNAME.github.io/labour-book/`.
6. On the phone open that link in Chrome → menu (⋮) → **Add to Home screen** / **Install app**.

## Important
- Data is stored only on the phone that was used. It is not sent to GitHub or any server.
- Two phones do not share data. Use backup and restore to move it.
- Clearing browser data erases the records, so save a backup file every week.
- Voice typing needs internet on most phones.
- After changing files, also raise `labour-book-v1` in `sw.js`.
