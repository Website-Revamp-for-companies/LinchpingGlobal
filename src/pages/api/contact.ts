import type { NextApiRequest, NextApiResponse } from 'next';
import { createMailer } from '../../lib/mailer';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '32kb',
    },
  },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');

    return res.status(405).json({
      success: false,
      message: 'Method not allowed.',
    });
  }

  const {
    name,
    email,
    company = '',
    sector = '',
    interest = [],
    brief,
    lp_hp_check = '',
  } = req.body || {};

  // Basic honeypot protection
  if (lp_hp_check) {
    return res.status(400).json({
      success: false,
      message: 'Invalid submission.',
    });
  }

  // Server-side validation
  if (
    typeof name !== 'string' ||
    !name.trim() ||
    name.length > 150 ||
    typeof email !== 'string' ||
    email.length > 254 ||
    !/^[^\s@<>,;:"\\]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email) ||
    typeof company !== 'string' ||
    company.length > 200 ||
    typeof sector !== 'string' ||
    sector.length > 200 ||
    typeof brief !== 'string' ||
    !brief.trim() ||
    brief.length > 5000 ||
    !Array.isArray(interest) ||
    interest.length > 30 ||
    !interest.every(
      (item: unknown) =>
        typeof item === 'string' && item.length <= 200
    )
  ) {
    return res.status(400).json({
      success: false,
      message: 'Please provide valid contact details.',
    });
  }

  const sender = process.env.SMTP_USER;
  const recipient = process.env.CONTACT_TO_EMAIL;

  if (!sender || !recipient) {
    return res.status(503).json({
      success: false,
      message: 'Email service is currently unavailable.',
    });
  }

  try {
    const transporter = createMailer();

    try {
      const result = await transporter.sendMail({
        from: {
          name:
            process.env.CONTACT_FROM_NAME ||
            'Linchpin Global Website',
          address: sender,
        },

        to: recipient,
        replyTo: { address: email },

        subject: 'New Project Inquiry | Linchpin Global',

        text: `
NEW PROJECT INQUIRY
Linchpin Global Website

----------------------------------------

Name: ${name.trim()}
Email: ${email}
Company: ${company.trim() || 'Not specified'}
Organization Type: ${sector.trim() || 'Not specified'}

Areas of Interest:
${interest.join(', ') || 'Not specified'}

Project Brief:
${brief.trim()}

----------------------------------------

Submitted at: ${new Date().toISOString()}
Source: Linchpin Global Contact Form
        `.trim(),
      });

      if (!result.accepted.length || result.rejected.length) {
        throw new Error('SMTP recipient was not accepted.');
      }

      console.log('[Contact API] Email accepted:', result.messageId);

      return res.status(200).json({
        success: true,
        message:
          'Thank you! Your inquiry has been submitted successfully. Our team will be in touch.',
      });
    } finally {
      transporter.close();
    }
  } catch (error) {
    console.error(
      '[Contact API] Delivery failed:',
      error instanceof Error ? error.name : 'Unknown error'
    );

    return res.status(500).json({
      success: false,
      message:
        'Unable to send your inquiry. Please try again or contact us directly.',
    });
  }
}
