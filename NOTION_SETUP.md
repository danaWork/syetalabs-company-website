# Notion Database Integration Setup Guide

## Step 1: Install Notion SDK

```bash
npm install @notionhq/client
```

## Step 2: Create Notion Integration

1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Click "Create new integration"
3. Name it: **"Syeta Labs Contact Form"**
4. Choose workspace and click "Submit"
5. Copy the **Internal Integration Token** (this is your API key)

## Step 3: Create Notion Database

1. Create a new database in Notion with these columns:
   - **Name** (Title) - for fullName
   - **Email** (Email) - for email
   - **Subject Type** (Select) - for inquiryType
   - **Message** (Rich text) - for message
   - **Submitted At** (Date) - auto-filled with submission date
   - **Status** (Select) - optional, for tracking
   - **Priority** (Select) - optional, for prioritization

2. For **Subject Type**, create these select options:
   - General Inquiry
   - Business / Partnerships
   - Support
   - Feedback
   - Feature Request
   - Other

## Step 4: Share Database with Integration

1. Open your Notion database
2. Click the "Share" button (top right)
3. Under "Integrations", add your "Syeta Labs Contact Form" integration
4. Grant it Edit permissions

## Step 5: Get Database ID

1. Open your database URL: `https://notion.so/your-workspace/DATABASE_ID?v=...`
2. Copy the DATABASE_ID (the 32-character string after `/`)

## Step 6: Add Environment Variables

Create/update `.env.local` in your project root:

```env
# Existing email variables (keep these)
RESEND_API_KEY=your_resend_api_key
RESEND_FROM=noreply@yourdomain.com
RESEND_TO=your_email@yourdomain.com

# New Notion variables
NOTION_API_KEY=your_notion_internal_token
NOTION_DATABASE_ID=your_database_id_32_characters
```

## Step 7: Test

1. Restart your development server: `npm run dev`
2. Submit a test form at `/contact`
3. Check your Notion database - the entry should appear!

## Notes

- Email notifications still work even if Notion fails
- The integration will gracefully handle Notion errors without breaking the form
- Make sure the "Subject Type" select options match your form options
- Submitted At will automatically be set to the current date/time

That's it! Your contact form is now connected to Notion. 🎉
