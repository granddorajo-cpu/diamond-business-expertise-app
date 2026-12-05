# HeyGen video helper

This folder contains a standalone example for submitting a talking-avatar video to HeyGen.

## Scope
- The helper is separate from the portfolio website.
- It does not modify `index.html`, the CV, or any public page.
- It does not bypass HeyGen consent, account limits, or credit usage.

## Requirements
- Node.js 18 or newer (built-in `fetch`).
- A HeyGen API key stored locally as an environment variable.
- The approved Digital Twin avatar look ID.
- Optional voice ID; if omitted, the avatar's default voice is used.

## Run locally
Set the environment variables in your terminal (do not put secrets in this repository):

```bash
export HEYGEN_API_KEY="YOUR_PRIVATE_API_KEY"
export HEYGEN_AVATAR_ID="YOUR_APPROVED_AVATAR_LOOK_ID"
node heygen/create-avatar-video.mjs
```

On Windows PowerShell:

```powershell
$env:HEYGEN_API_KEY="YOUR_PRIVATE_API_KEY"
$env:HEYGEN_AVATAR_ID="YOUR_APPROVED_AVATAR_LOOK_ID"
node heygen/create-avatar-video.mjs
```

The script submits one generation request and prints the returned video ID. A successful request uses the credits/limits of the HeyGen workspace. Saving code in GitHub does not provide or reduce HeyGen credits.

Do not commit API keys, access tokens, or other credentials.
