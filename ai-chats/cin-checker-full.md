## User

## The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. Live link to the page. It must open for anyone, without signing in.
2. Code repository. A public GitHub link, with all your code pushed.
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a file: open the chat, press Ctrl+P (Cmd+P on a Mac), choose “Save as PDF”, and put the PDFs in a folder named ai-chats in your repository. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. A video, 10 minutes or less, with your screen, face and voice. Show the page working, explain one design decision you are proud of, walk through the code, and show at least one place the AI got something wrong and how you caught it.,,,

- FileSure: You passed the screening! Your CIN checker project is due Dec 27, 11:59 PM IST. They explicitly allow AI tools, so I can help build it. [Project email](https://mail.google.com/mail/#all/1a2a72775387a0c0)

## ChatGPT

Worked for 1m 15s

## User

<send_user_message_question_reply>
[{"questionItemId":"[\"request_user_input_async\",\"call_605dd7b6448544d5afc4711f816f4217\",0]","question":"GitHub’s connector can push code but can’t create a repository. Which destination should I use?","answer":"1"}]
</send_user_message_question_reply>

## ChatGPT

Worked for 5m 38s

Prashanth, your FileSure CIN & LLPIN Checker is live! 🚀

1. Live website ✅

Open CIN & LLPIN Checker

Verified that it opens without signing in.

2. Public GitHub repository ✅

View complete source code

Features implemented
Bulk CIN and LLPIN validation
Precise error messages
Company type, state, listing status and incorporation year
Colour-coded format breakdown
Valid and invalid result filters
CSV download
Responsive mobile and desktop design
Browser-local processing for privacy

Testing: All eight automated tests passed, including 50,000 identifiers.

The checker validates identifier formats. Actual company registration requires MCA verification.

3. AI chat submission ⏳

I've created the ai-chats folder.

I couldn't access this conversation's sharing or printing controls. You'll need to:

Click Share in ChatGPT and copy the conversation link.
Press Ctrl + P and select Save as PDF.
Upload the complete PDF to the ai-chats folder.
4. Video recording ⏳

Record yourself with your screen, face and voice using this outline.

Time	What to demonstrate
0–1 min	Introduction and problem statement
1–3 min	Live website and validation examples
3–4 min	Colour-coded design decision
4–6 min	Code walkthrough
6–7 min	AI mistake and correction
7–8 min	Testing and conclusion

Real AI mistake to demonstrate: My initial code rejected AAA-12345 for incorrect length but missed the specific extra-digit error. An automated test exposed this, and I corrected it. The regression test is included in GitHub.

You can reproduce the test yourself before recording.

Deadline: 27 December 2026, 11:59 PM IST.

The website and repository are complete. The original chat export, share link and personal video remain before submission.

## User

add these project in my resume if it good

## ChatGPT

Worked for 1m 11s

Yes, this project is worth including, especially for software development and full-stack internships.

I've updated your one-page résumé with:

CIN & LLPIN Checker as your second major project.
Clickable live demo and GitHub links.
Eight automated tests and 50,000-line batch testing.
JavaScript, HTML, CSS and responsive web development skills.

Download Prashanth_S_Software_Resume.pdf

Your original résumé is preserved.

## User

Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

## ChatGPT

Worked for 39s

FileSure now requires Markdown (.md) exports and public chat links. I've updated your ai-chats folder accordingly.

Step 1 — Get the share link
Click Share at the top of this conversation.
Click Copy link.
Paste the link here.
Step 2 — Export the conversation
Install ChatGPT Full Chat Export.
Open this conversation.
Click Export to Markdown. 
Chrome Web Store
Upload the downloaded .md file here.

Send me both the share link and Markdown file. I'll upload the unedited export to your GitHub repository and verify it.

I cannot access this conversation's Share button directly. Review the conversation for personal information before publishing, since it also contains your résumé discussion.

Sources

## User

Export failed: Could not locate the conversation scroll container. Make sure you are on an active ChatGPT chat page.

## ChatGPT

Worked for 7s

This error usually means the extension cannot recognize ChatGPT’s current page layout.

Fix 1 — Refresh the page
Open this conversation in Google Chrome.
Press Ctrl + Shift + R.
Wait until the conversation loads completely.
Scroll to the top.
Try Export to Markdown again.
Fix 2 — Use another extension

If that fails, install ChatGPT Chat Converter. It supports Markdown exports and shared ChatGPT links. 
Chrome Web Store

Click Share → Copy link on this conversation.
Open that link in a new Chrome tab.
Open the new extension.
Select Markdown (.md) and all messages.
Download the file.

Upload the .md file here and paste your share link. I'll handle the GitHub upload to your ai-chats folder.

Sources

## User

both is not working

## ChatGPT

Worked for 1m

I built a custom Chrome extension for you that avoids the “Could not locate the conversation scroll container” error.

Step 1 — Download

📥 CIN-Chat-Exporter.zip

Step 2 — Install it
Extract the ZIP file.
Open Chrome and enter chrome://extensions/
Enable Developer mode in the top-right corner.
Click Load unpacked.
Select the extracted folder containing manifest.json.
Step 3 — Export this chat
Return to this conversation.
Click the Extensions 🧩 icon.
Select Local Chat Markdown Exporter.
Click Read loaded messages.
Check that the entire conversation is present.
Click Save .md file.

If automatic detection fails, highlight the complete conversation and choose Read selected text.

The extension passed four simulated extraction tests, although I couldn't test it directly against your ChatGPT session.

Upload the downloaded .md file here. I'll add it to your GitHub ai-chats folder.

## User

Uploaded a file

.md

## ChatGPT

Worked for 10s

You uploaded the extension ZIP file. It doesn't contain the .md conversation yet.

Extract the ZIP.
Open chrome://extensions/.
Enable Developer mode → Load unpacked.
Select the extracted folder.
Open this chat and click Local Chat Markdown Exporter.
Click Read loaded messages → Save .md file.

Upload cin-checker-chat.md here. I'll push it to your GitHub repository.

## User

how to enable the developer mode

## ChatGPT

Enable Developer Mode in Google Chrome
Open Google Chrome.
Copy and paste this into the address bar:
chrome://extensions/

Press Enter.
Look at the top-right corner of the page.
Turn on the Developer mode toggle.
Click Load unpacked in the top-left corner.
Select your extracted CIN-Chat-Exporter folder.
Click Select Folder.

✅ Your extension should now be installed.

If you cannot find Developer mode, send me a screenshot of your Chrome extensions page.

## User

Uploaded an image

## ChatGPT

You're currently on the Chrome Web Store. Developer mode is on a different page.

Follow these steps
Press Ctrl + L on your keyboard.
Paste the following address into the browser address bar:

chrome://extensions/

Press Enter.
Look at the top-right corner for Developer mode.
Turn it ON.
Click Load unpacked.
Select the extracted CIN-Chat-Exporter folder.

Important: Don't paste the address into the search box shown in your screenshot.

Send me a screenshot after completing step 3, and I'll guide you further.

## User

[https://chromewebstore.google.com/category/extensions/productivity/developer?utm_source=ext_app_menu](https://chromewebstore.google.com/category/extensions/productivity/developer?utm_source=ext_app_menu)

## ChatGPT

That link opens the Chrome Web Store. You need Manage Extensions.

Try this easier method
Click the three dots (⋮) at the top-right corner of Chrome.
Click Extensions.
Select Manage Extensions.
Enable Developer mode in the top-right corner.
Click Load unpacked.
Select your extracted CIN-Chat-Exporter folder.

Alternatively, press Ctrl + L, type chrome://extensions/ and press Enter.

Send me a screenshot of the new page.

## User

Uploaded an image

## ChatGPT

✅ Developer mode is already enabled! You're using Brave browser, which is fine.

Now follow these steps:

Click Load unpacked in the top-left corner of your screenshot.
Go to your Downloads folder.
If you haven't extracted CIN-Chat-Exporter.zip, right-click it and choose Extract All.
Select the extracted folder containing manifest.json.
Click Select Folder.
Return to this ChatGPT conversation.
Click the 🧩 extension icon.
Select Local Chat Markdown Exporter.
Click Read loaded messages → Save .md file.

Upload the downloaded .md file here, and I'll handle the GitHub upload.

## User

Uploaded an image

## ChatGPT

✅ The extension is installed successfully! I can see the error “No message labels found.”

Use the second option now.

Close the extension popup.
Scroll to the beginning of this conversation.
Select the conversation text from the first message to the last using your mouse.
Keep the text highlighted.
Click the L extension icon at the top right.
Click Read selected text.
Click Save .md file.

Once downloaded, upload the .md file here.

Also, click the Share icon (↑) at the top-right of your ChatGPT conversation and copy the share link.

## User

Make it simple 

## ChatGPT

Close the popup.
Press Ctrl + A to select all.
Click the L extension icon.
Click Read selected text.
Click Save .md file.
Upload the downloaded file here.

I'll handle the rest.

## User

where is popoup

## ChatGPT

The popup is the white box in your screenshot titled “Chat to Markdown.”

Just click anywhere outside that white box to close it. Then press Ctrl + A.

## User

which one

## ChatGPT

Click the black area below the white box, anywhere near the conversation text. Then press Ctrl + A.

## User

# Chat to Markdown

Load the full conversation first. Only messages present on this page can be captured.

Read loaded messages Read selected text

For selection mode, highlight the whole conversation on the page before opening this popup.



Check every turn before sharing. Text only. Files, images, and hidden or unloaded messages are excluded. No upload.

## ChatGPT

Close the white popup.
Press Ctrl + A.
Click the L extension icon again.
Click Read selected text (the second button).
Click Save .md file.

## User

where is white popup

## ChatGPT

The white popup is the box titled “Chat to Markdown” in the top-right corner of your screenshot.

If you cannot see it now, it is already closed.

Just press Ctrl + A now.

## User

Loading older messages…
where is popoup
The popup is the white box in your screenshot titled “Chat to Markdown.”

Just click anywhere outside that white box to close it. Then press Ctrl + A.

which one
Click the black area below the white box, anywhere near the conversation text. Then press Ctrl + A.

Chat to Markdown
Load the full conversation first. Only messages present on this page can be captured.

Read loaded messages Read selected text

For selection mode, highlight the whole conversation on the page before opening this popup.


Check every turn before sharing. Text only. Files, images, and hidden or unloaded messages are excluded. No upload.

Close the white popup.
Press Ctrl + A.
Click the L extension icon again.
Click Read selected text (the second button).
Click Save .md file.
where is white popup
The white popup is the box titled “Chat to Markdown” in the top-right corner of your screenshot.

If you cannot see it now, it is already closed.

Just press Ctrl + A now.

## ChatGPT

Only recent messages are loaded.

Scroll up until you see your first message, “The task: build a CIN checker.”
Wait for older messages to load.
Press Ctrl + A.
Click L → Read selected text → Save .md file.

Upload the downloaded file here.

## User

Uploaded a file

## ChatGPT

Worked for 7s

I received cin-checker-chat.md, but it contains only the last few messages. The project-building conversation is missing, so I haven't uploaded it to GitHub.

Let's try a simpler approach.

Click Share (↑) in the top-right corner of this ChatGPT conversation.
Click Copy link.
Paste the link here.

I'll check whether I can access the complete conversation from that link.

## User

which one
Click the black area below the white box, anywhere near the conversation text. Then press Ctrl + A.

Chat to Markdown
Load the full conversation first. Only messages present on this page can be captured.

Read loaded messages Read selected text

For selection mode, highlight the whole conversation on the page before opening this popup.


Check every turn before sharing. Text only. Files, images, and hidden or unloaded messages are excluded. No upload.

Close the white popup.
Press Ctrl + A.
Click the L extension icon again.
Click Read selected text (the second button).
Click Save .md file.
where is white popup
The white popup is the box titled “Chat to Markdown” in the top-right corner of your screenshot.

If you cannot see it now, it is already closed.

Just press Ctrl + A now.

Loading older messages…
where is popoup
The popup is the white box in your screenshot titled “Chat to Markdown.”

Just click anywhere outside that white box to close it. Then press Ctrl + A.

which one
Click the black area below the white box, anywhere near the conversation text. Then press Ctrl + A.

Chat to Markdown
Load the full conversation first. Only messages present on this page can be captured.

Read loaded messages Read selected text

For selection mode, highlight the whole conversation on the page before opening this popup.


Check every turn before sharing. Text only. Files, images, and hidden or unloaded messages are excluded. No upload.

Close the white popup.
Press Ctrl + A.
Click the L extension icon again.
Click Read selected text (the second button).
Click Save .md file.
where is white popup
The white popup is the box titled “Chat to Markdown” in the top-right corner of your screenshot.

If you cannot see it now, it is already closed.

Just press Ctrl + A now.
Only recent messages are loaded.

Scroll up until you see your first message, “The task: build a CIN checker.”
Wait for older messages to load.
Press Ctrl + A.
Click L → Read selected text → Save .md file.
Upload the downloaded file here.

## ChatGPT

Prashanth, leave the extension for now.

Click the ↑ Share icon at the top-right of this ChatGPT conversation, next to the settings icon.

Then click Copy link and paste it here.

The link should look like https://chatgpt.com/share/...

## User

wherwe

## ChatGPT

Look at the top-right corner of your ChatGPT page, just below the browser toolbar.

Click the ↑ icon (arrow coming out of a box) immediately to the left of the sliders icon.

That's the Share button.

## User

[https://chatgpt.com/c/6b2d4d99-9420-83ec-af3f-e37407827a08](https://chatgpt.com/c/6b2d4d99-9420-83ec-af3f-e37407827a08)

## ChatGPT

This is your private chat link. FileSure cannot open it.

Find Build CIN Checker Website in the left sidebar.
Hover over it and click ⋯.
Select Share.
Click Copy link.
Paste it here.

The correct link should contain chatgpt.com/share/.
