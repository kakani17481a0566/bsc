# definitive-google-oauth-guide.md

## FIXING THE "ACCESS BLOCKED / VERIFICATION" ERROR

You are seeing this error because your app is in "Testing" mode and you haven't authorized your own email address to use it.

### Step 1: Add Yourself as a Test User (CRITICAL)
1. Go to the **[OAuth consent screen](https://console.cloud.google.com/apis/credentials/consent)** page in Google Cloud Console.
2. Scroll down to the **"Test users"** section.
3. Click the **+ ADD USERS** button.
4. Type your email: `kakanimohithkrishnasai@gmail.com`
5. Click **SAVE**.
   *   *Now your email is whitelisted to use the app.*

### Step 2: Fix the Redirect URI (Error 400)
1. Go to the **[Credentials](https://console.cloud.google.com/apis/credentials)** page.
2. Click on the **Name** of your OAuth 2.0 Client ID (e.g., "n8n").
3. Scroll down to **"Authorized redirect URIs"**.
4. Check if this exact URL is there:
   `http://localhost:5678/rest/oauth2-credential/callback`
5. If not, click **ADD URI**, paste it, and click **SAVE**.

### Step 3: Enable APIs
1. Go to **[Library](https://console.cloud.google.com/apis/library)**.
2. Search for **"Google Drive API"** -> Make sure it says **Enabled**.
3. Search for **"YouTube Data API v3"** -> Make sure it says **Enabled**.

### Step 4: Connect in n8n (Final Step)
1. Go back to your n8n tab (`http://localhost:5678/home/credentials`).
2. Click **Create New** (or open the saved one).
3. Ensure the **Client ID** and **Client Secret** match what is in your Google Console.
4. Click **Connect my account**.
5. **Popup**: Login with `kakanimohithkrishnasai@gmail.com`.
6. **Warning Screen**: If you see "Google hasn't verified this app":
   *   Click **Continue** or **Advanced** -> **Go to n8n Local (unsafe)**.
7. Click **Allow**.

**Success!** The Green "Connected" badge should appear.
