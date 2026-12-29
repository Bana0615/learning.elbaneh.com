# Content Management Setup: Image Optimization & GitHub Secrets

The image optimization workflow (`.github/workflows/tinypng.yml`) runs automatically on the `cms-template` branch whenever images are uploaded via the CMS. To securely compress images using the TinyPNG API without exposing private credentials, you must follow these setup steps to generate an API key and add it to your GitHub repository.

---

## Step 1: Create a GitHub Account (If you don't have one)

1. Go to [github.com](https://github.com).
2. Click **Sign up** in the top right corner.
3. Follow the prompts to enter your email, create a password, and choose a username.
4. Verify your email address via the code sent to your inbox.

---

## Step 2: Generate a TinyPNG API Key

1. Go to [tinify.com](https://tinify.com/) (the parent company of TinyPNG) and create an account or sign in.
2. Once logged in, click on your profile icon/name in the top-right corner and select **Account**.
3. Navigate to the **API** section from the account menu.
4. Look for the text: _"Visit the Developer API page to get more details and acquire your API key now."_ and click the **Developer API** link within it.
5. Click the **Create API key** button.
6. Click **Go to dashboard** to view your keys.
7. Copy your new API key string, and **send it to your developer via email** so it can be wired into the production environments if needed.

---

## Step 3: Add the API Key to GitHub Repository Secrets

_Note: This step requires Admin/Settings access to the GitHub repository._

1. **Navigate to Repository Settings:**
   - Go to your repository page on **GitHub.com**.
   - Click on the **Settings** tab (represented by a gear icon) in the top repository navigation bar.

2. **Locate Actions Secrets:**
   - In the left-hand sidebar menu, scroll down to the **Security** section.
   - Click on the **Secrets and variables** dropdown menu to expand it.
   - Select **Actions** from the options.

3. **Create a New Secret:**
   - Click the green **New repository secret** button in the upper-right corner of the _Repository secrets_ section.

4. **Enter Configuration Values:**
   - **Name:** Enter exactly `TINYPNG_API_KEY` (must be uppercase with underscores).
   - **Secret:** Paste the secret key string copied from your Tinify dashboard.

5. **Save the Secret:**
   - Click the green **Add secret** button at the bottom of the form.

---

## How it Works

Once saved, GitHub encrypts the value. The automated pipeline securely injects this key at runtime via the environment variable reference (`${{ secrets.TINYPNG_API_KEY }}`). The key remains completely masked in all build and workflow logs, ensuring your credentials are never exposed to the public web browser or frontend codebase.

_Note: Free accounts only get 500 free conversions per month._
