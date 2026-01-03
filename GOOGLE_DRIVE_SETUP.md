# How to Connect Google Drive to n8n (Local)

To use Google Drive nodes, you need to set up **OAuth2 Credentials**. Since you are running n8n locally, you must create a project in the Google Cloud Console.

## Step 1: Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Click the project dropdown (top left) -> **New Project**.
3. Name it "n8n Automation" and create it.

## Step 2: Enable Google Drive API
1. In the sidebar, go to **APIs & Services** -> **Library**.
2. Search for **"Google Drive API"**.
3. Click **Enable**.

## Step 3: Configure OAuth Consent Screen
1. Go to **APIs & Services** -> **OAuth consent screen**.
2. Choose **External** -> Create.
3. **App Name**: "n8n Local" (or anything).
4. **User Support Email**: Select your email.
5. **Developer Contact**: Select your email.
6. Click **Save and Continue** -> **Save and Continue** (skip scopes for now) -> **Back to Dashboard**.
7. **IMPORTANT**: Under "Publishing Status", click **Publish App** (otherwise you can't access it easily).

## Step 4: Create Credentials
1. Go to **APIs & Services** -> **Credentials**.
2. Click **Create Credentials** -> **OAuth client ID**.
3. **Application Type**: Web application.
4. **Name**: "n8n".
5. **Authorized Redirect URIs**:
   - Click "Add URI".
   - Paste: `http://localhost:5678/rest/oauth2-credential/callback`
6. Click **Create**.
7. Copy the **Client ID** and **Client Secret**.

## Step 5: Enter in n8n
1. Open your n8n workflow.
2. Double-click the **Upload to Drive** (or Download) node.
3. Under **Credential for Google Drive**, select **Create New**.
4. Paste the **Client ID** and **Client Secret**.
5. Click **Connect my account**.
6. A popup will appear -> Select your Google Account -> Allow.

---

# Fixing the "No Binary Data" Error

The error `expects binary file 'data', but none was found` means n8n successfully ran the previous step but didn't receive a file.

**Possible Causes:**
1. **File Not Found**: You haven't created the `NotebookLM_Video.mp4` file in Drive yet.
2. **Access Denied**: Your Credential isn't set up (see above).
3. **Wrong Name**: The file name in Drive must match **exacty** `NotebookLM_Video.mp4`.

**Try this:**
1. Manually upload a dummy video named `NotebookLM_Video.mp4` to your Google Drive root folder.
2. Run the **"Download Video from Drive"** node manually (click the "Play" button on that node).
3. Check if it turns Green and if the "Binary" tab in output shows the file.
