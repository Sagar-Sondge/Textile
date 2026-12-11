# EmailJS setup (5 minutes, free)
1. Create an account at emailjs.com -> Email Services -> Add Service (Gmail etc.) -> copy the **Service ID**.
2. Email Templates -> Create. Set "To email" to your own address and "Reply-To" to {{reply_to}}.
   Use these variables in the template body: {{from_name}}, {{company}}, {{from_email}}, {{phone}},
   {{country}}, {{fabric}}, {{quantity}}, {{message}}. Copy the **Template ID**.
3. Account -> General -> copy the **Public Key**.
4. Copy `.env.example` to `.env`, paste the three values, restart `npm run dev`.
5. On Vercel: Project -> Settings -> Environment Variables -> add the same three names, then redeploy.
Until these are set, the form opens WhatsApp with the enquiry filled in, so no lead is lost.
