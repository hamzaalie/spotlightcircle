# How to Run Spotlight Circles on Your Computer
### A Simple Guide for Non-Technical Users

---

## Before You Start — What You Need

You need to install **three free programs** on your computer before anything else. This only needs to be done once.

---

## Step 1 — Install Node.js

Node.js is the engine that runs the website on your computer.

1. Open your browser and go to: **https://nodejs.org**
2. Click the big green button that says **"LTS"** (it's the recommended version)
3. Download the installer and double-click it to install
4. Click "Next" through all the steps and then "Finish"

✅ **How to check it worked:** Open the Start Menu, search for **"PowerShell"**, open it, type `node -v` and press Enter. You should see a number like `v20.x.x`.

---

## Step 2 — Install Visual Studio Code (VS Code)

VS Code is a free code editor that makes it very easy to open and run the project.

1. Go to: **https://code.visualstudio.com**
2. Click the big blue **"Download for Windows"** button
3. Open the downloaded installer and click through to install it
4. When asked, tick ✅ **"Add to PATH"** and ✅ **"Open with Code"** — these are important!
5. Click Install, then Finish

---

## Step 3 — Get the Project Files

You have two options to get the project files onto your computer:

**Option A: Clone via Git (Recommended)**
If you have Git installed, open your terminal (PowerShell or Command Prompt) and run:
```
git clone https://github.com/hamzaalie/spotlightcircle.git
cd spotlightcircle
```

**Option B: Download as ZIP**
1. Go to the project repository: **https://github.com/hamzaalie/spotlightcircle**
2. Click the green **"Code"** button and select **"Download ZIP"**
3. Right-click the downloaded ZIP file and choose **"Extract All..."**
4. Choose a place to extract it (e.g. your Desktop or Documents) and click **"Extract"**

You now have a folder with all the project files ready to open.

---

## Step 4 — Open the Project in VS Code

1. Open the extracted project folder on your computer
2. **Right-click** anywhere inside the folder (on an empty space)
3. Click **"Open with Code"** from the menu

   > 💡 If you don't see "Open with Code", open VS Code first, then go to **File → Open Folder** and select the project folder.

4. VS Code will open with all the project files visible on the left side

Now open the **built-in terminal** inside VS Code:
- Go to the top menu → **Terminal → New Terminal**
- A terminal panel will appear at the bottom of the screen

✅ You are now ready to type commands — **use this terminal for all the steps below** instead of PowerShell.

---

## Step 5 — Install the Project's Dependencies

The project uses many helper packages. You need to download them once.

In the VS Code terminal, type the following and press **Enter**:

```
npm install
```

⏳ This will take 1–3 minutes. You will see a lot of text scrolling. That is normal. Wait until it stops and you see the `>` cursor again.

---

## Step 6 — The .env File (Already Included!)

> ✅ **Good news — you don't need to do anything here.** The `.env` file with all the credentials (database, payments, email, AI) is already included in the project folder. Everything is pre-configured.

If for any reason the `.env` file is missing, contact the person who sent you the project and ask them to include it.

---

## Step 7 — Set Up the Database

This connects the application to its online database. Run this command in the VS Code terminal:

```
npx prisma generate
```

Wait for it to finish (about 10–20 seconds). You should see a message like `✔ Generated Prisma Client`.

---

## Step 8 — Start the Application

Now you can run the website! Type this command and press **Enter**:

```
npm run dev
```

⏳ Wait about 10–15 seconds. You will see a message like:

```
▲ Next.js 14.x.x
  - Local: http://localhost:3000
✓ Ready in 2.5s
```

**The application is now running!**

---

## Step 9 — Open the Website

1. Open any web browser (Chrome, Edge, Firefox)
2. In the address bar, type:

```
http://localhost:3000
```

3. Press **Enter**

🎉 **You should now see the Spotlight Circles website running on your computer!**

---

## Step 10 — Create an Account & Explore

1. Click **"Get Started"** or **"Sign Up"** on the homepage
2. Enter any email address and a password of your choice
3. Click **Sign Up**
4. You will be taken to the dashboard

From there you can explore all the features — invite partners, view the directory, check the pricing page, and more.

---

## Step 11 — How It Works & Testing Stripe

Now that you have an account, you can simulate how professional networking works on Spotlight Circles:

1. **Build Your Circle:** Go to your dashboard and invite a trusted professional partner via email. If they accept, they will appear on your public directory page.
2. **Accept Partnerships:** When a professional invites you, you will see a pending request to accept or decline.
3. **Public Directory:** Navigate to the main directory. Click any professional to view their public page and see who is in "their circle".
4. **Submit a Referral Request:** Anyone can visit a professional's page and formally request a referral to one of their trusted partners.

### 💳 Testing the Stripe Subscription
When you click **"Get Started"** on the pricing page to upgrade your account, you will be taken to a secure **Stripe Checkout** test page.
- Do **NOT** use a real credit card! This is a test environment.
- For the **card number**, repeatedly type: `4242 4242 4242 4242`
- For the **expiration date** (MM/YY), use any future date (e.g., `12/30`).
- For the **CVC**, use any 3 digits (e.g., `123`).
- For the **zip code**, use any 5 digits.

---

## Step 12 — Access the Admin Panel (Optional)

The admin panel gives access to user management, platform analytics, referral oversight, and more. To access it, you need to **promote your account to Admin**.

### How to become an Admin:

1. Make sure the app is running (`npm run dev`)
2. In the VS Code terminal, open a **second terminal** (click the `+` icon at the top of the terminal panel)
3. Run this command:

```
npx prisma studio
```

4. A browser window will open (Prisma Studio)
5. Click on the **`users`** table on the left
6. Find your account by email
7. Click on your row to expand it
8. Change the **`role`** field from `PROFESSIONAL` to `ADMIN`
9. Click **Save 1 change**
10. Go back to the website, **sign out**, then **sign back in**

### Accessing the Admin Panel:

- After signing back in, you will see an **"Admin Panel"** button in the top navigation
- Or go directly to: `http://localhost:3000/admin`

### What you can do in the Admin Panel:

| Section | What it does |
|---|---|
| **Overview** | Platform-wide stats and activity |
| **Users** | View, edit, or delete all user accounts |
| **Analytics** | Referral stats, conversion rates, growth charts |
| **Referrals** | See all referrals across the platform |
| **Categories** | Manage profession categories |
| **Settings** | Configure email templates and platform settings |
| **Support** | View and respond to support tickets |

---

## How to Stop the Application

When you are done, go back to the VS Code terminal and press:

```
Ctrl + C
```

Then type `Y` and press Enter. The website will stop running.

---

## How to Start It Again Later

Every time you want to run the website again:

1. Open the project in VS Code (same as Step 4)
2. Type `npm run dev` and press Enter
3. Open `http://localhost:3000` in your browser

That's it! Steps 1–6 only need to be done **once**.

---

## Troubleshooting

### ❌ "'npm' is not recognized as a command"
→ Node.js was not installed correctly. Go back to Step 1 and reinstall it.

### ❌ "Port 3000 is already in use"
→ Another application is using port 3000. In PowerShell, type:
```
$env:PORT=3001; npm run dev
```
Then open `http://localhost:3001` instead.

### ❌ The page shows an error or doesn't load
→ Make sure the PowerShell window is still open and showing `✓ Ready`. If it crashed, just type `npm run dev` again.

### ❌ "Cannot find module" error during `npm run dev`
→ Run `npm install` again, then try `npm run dev`.

---

## Important Notes

- **Keep PowerShell open** while you are using the website. If you close it, the website will stop.
- **Internet connection required** — the database and AI features connect to online services.
- **No installation on the internet** — this runs only on your local computer. Nobody else can see it.

---

*If you get stuck, take a screenshot of the error message and send it to the project author.*
