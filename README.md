# PlainSign

**Live:** [devadd2105-max.github.io/Plain-Sign/](https://devadd2105-max.github.io/Plain-Sign/)

An AI legal document explainer that hides personal details before any AI sees the document.

- **Redaction on your device:** NRIC/FIN, phone numbers, emails, card, account, passport and vehicle numbers, dates of birth, and some address and name patterns. You can add your own words to hide, and edit the result.
- **Three document types:** internship, job or phone plan; tenancy agreement; letter or form.
- **Four languages:** English, Chinese, Malay and Tamil, including headings and risk labels.
- **Works across screens:** laptop, tablet and phone layouts, with dark mode.
- **Source check:** each point quotes the document, and the app warns you when the quote is not found.

## Running it

Open `index.html` in a browser. Redaction works there. **AI explanations only work when the page is published as a hosted artifact.** Hosting it elsewhere needs a backend that holds the AI API key. Never put the key in the page.

## Test

    node test.js

## Limits

- Redaction can miss things, especially names and addresses. Check the text before sending it.
- Reads pasted text and `.txt` files (UTF-8 or UTF-16) only.
- Translated results keep the buttons, errors and warnings around them in English.
- Explanations can be wrong. This is not legal advice.

## Review and sources

- Line-by-line review: each line gets a verdict, and absent protections are listed. It can still miss problems.
- Built-in examples show the output without live AI.
- Legal pointers come only from a fixed list of Singapore government pages in `index.html` (`SOURCES`), checked on 30 Nov 2026. Recheck them before relying on them.
- Names after titles, labels or greetings, in "I, ..." statements and beside roles in brackets are hidden. Other names may be missed.
- Browser extensions can read pasted text before it is hidden; the page can only ask some of them not to.
