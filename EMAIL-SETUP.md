# Make "Place Order" send a real email (EmailJS, free, no server)

Takes about 5 minutes. Do it on a laptop or in your phone browser.

## 1. Make the account
1. Go to https://www.emailjs.com and sign up (free plan: 200 emails/month).
2. Verify your email.

## 2. Connect the sender (Email Services)
1. Dashboard > Email Services > Add New Service > Gmail.
2. Log in with the Gmail you want orders to come FROM (e.g. pormatika@gmail.com).
3. Save. Copy the **Service ID** (looks like `service_abc123`).

## 3. Make the email template (Email Templates)
1. Email Templates > Create New Template.
2. **To Email**: `{{to_email}}`
3. **Subject**: `Order {{order_id}} confirmed, salamat {{to_name}}!`
4. In the content editor, switch to the **Code Editor** (the `</>` button), delete what is there, and paste everything from `email-template.html`.
5. Save. Copy the **Template ID** (looks like `template_xyz789`).

## 4. Get your public key
Account > General > **Public Key**. Copy it.

## 5. Paste the 3 values
Open `email-config.js` and replace the three PASTE_... values. Save.

## 6. Test
Open the site, add a tee to the cart, Go to Checkout, use YOUR email, Place Order.
The email should arrive in under a minute (check Spam once).

## If it fails
- "Email is not set up yet": the three values are still PASTE_...
- "The email could not be sent: ...": the message after the colon is EmailJS's reason (wrong ID, template To field not `{{to_email}}`, or Gmail needs reconnecting).
- Nothing arrives: check Spam, and EmailJS Dashboard > Email History.

## Notes
- EmailJS only works when the site is served over http(s), such as GitHub Pages. It will also work from localhost.
- The public key can be seen by anyone who views the page source. That is normal for EmailJS. In its dashboard, Security tab, you can limit it to your site's domain, and the free plan caps at 200 emails/month, so a prankster can't send much.
- Sending to any email address a customer types is the whole joke, so keep the copy silly and never put real payment details in it.
