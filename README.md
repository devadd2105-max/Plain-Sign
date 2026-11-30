# PlainSign

An AI legal document explainer that hides personal details before any AI sees the document.

- **Redaction on your device:** NRIC/FIN, phone numbers, emails, card or account numbers, and some address and name patterns. You can add your own words to hide, and edit the result.
- **Three document types:** internship, job or phone plan; tenancy agreement; letter or form.
- **Four languages:** English, Chinese, Malay and Tamil, including headings and risk labels.
- **Works across screens:** laptop, tablet and phone layouts, with dark mode.
- **Source check:** each point quotes the document, and the app warns you when the quote is not found.

## Running it

Open `index.html` in a browser. Redaction works there. **AI explanations only work when the page is published as a Claude artifact.** Hosting it elsewhere needs a backend that holds the AI API key. Never put the key in the page.

## Test

    node test.js

## Limits

- Redaction can miss things, especially names and addresses. Check the text before sending it.
- Reads pasted text and `.txt` files only.
- Explanations can be wrong. This is not legal advice.

## Review and sources

- Line-by-line review: each line gets a verdict, and absent protections are listed. It can still miss problems.
- Built-in examples show the output without live AI.
- Legal pointers come only from a fixed list of Singapore government pages in `index.html` (`SOURCES`), checked on 28 Nov 2026. Recheck them before relying on them.
- Names written just before a role in brackets are hidden. Other unlabelled names may be missed.
- Browser extensions can read pasted text before it is hidden; the page can only ask some of them not to.
