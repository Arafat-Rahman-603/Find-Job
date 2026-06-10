const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, html }) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT, 10),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `"Find Job" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Email sending failed:', error.message);
    return false;
  }
};

const applicationEmailTemplate = ({ applicantName, applicantEmail, phone, resume, coverLetter, jobTitle, company }) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f7fa; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.07); }
        .header { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); padding: 32px; text-align: center; }
        .header h1 { color: #ffffff; margin: 0; font-size: 24px; }
        .header p { color: #e0e7ff; margin: 8px 0 0; font-size: 14px; }
        .content { padding: 32px; }
        .content h2 { color: #1e293b; font-size: 20px; margin-bottom: 24px; }
        .field { margin-bottom: 16px; padding: 12px 16px; background: #f8fafc; border-radius: 8px; border-left: 4px solid #6366f1; }
        .field-label { font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
        .field-value { font-size: 15px; color: #1e293b; word-break: break-all; }
        .cover-letter { margin-top: 24px; padding: 20px; background: #f8fafc; border-radius: 8px; }
        .cover-letter h3 { color: #1e293b; margin: 0 0 12px; font-size: 16px; }
        .cover-letter p { color: #475569; line-height: 1.6; margin: 0; white-space: pre-wrap; }
        .footer { padding: 24px 32px; background: #f8fafc; text-align: center; border-top: 1px solid #e2e8f0; }
        .footer p { color: #94a3b8; font-size: 13px; margin: 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📋 New Job Application</h1>
          <p>Someone applied for your job posting</p>
        </div>
        <div class="content">
          <h2>Application for: ${jobTitle} at ${company}</h2>
          <div class="field">
            <div class="field-label">Applicant Name</div>
            <div class="field-value">${applicantName}</div>
          </div>
          <div class="field">
            <div class="field-label">Email Address</div>
            <div class="field-value">${applicantEmail}</div>
          </div>
          <div class="field">
            <div class="field-label">Phone Number</div>
            <div class="field-value">${phone}</div>
          </div>
          <div class="field">
            <div class="field-label">Resume</div>
            <div class="field-value"><a href="${resume}" style="color: #6366f1;">${resume}</a></div>
          </div>
          ${coverLetter ? `
          <div class="cover-letter">
            <h3>Cover Letter</h3>
            <p>${coverLetter}</p>
          </div>
          ` : ''}
        </div>
        <div class="footer">
          <p>This email was sent from Find Job platform. Log in to your dashboard to manage applications.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

module.exports = { sendEmail, applicationEmailTemplate };
