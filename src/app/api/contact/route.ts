import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const senderName = String(body.sender_name || '').trim();
    const senderEmail = String(body.sender_email || '').trim();
    const subject = String(body.subject || 'General Inquiry').trim();
    const message = String(body.message || '').trim();

    if (!senderName || !senderEmail || !message) {
      return NextResponse.json(
        { error: 'Nama, email, dan isi pesan wajib diisi.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(senderEmail)) {
      return NextResponse.json(
        { error: 'Format alamat email tidak valid.' },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json(
        { error: 'Konfigurasi server belum lengkap.' },
        { status: 500 }
      );
    }

    // 1. Simpan ke Supabase terlebih dahulu (prioritas utama)
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    const { error: dbError } = await supabase.from('contact_messages').insert({
      sender_name: senderName,
      sender_email: senderEmail,
      subject,
      message,
    });

    if (dbError) {
      console.error('Supabase insert contact error:', dbError);
      return NextResponse.json(
        { error: 'Gagal menyimpan pesan ke database.' },
        { status: 500 }
      );
    }

    // 2. Kirim notifikasi email ke Gmail via Resend (non-blocking fallback)
    const resendApiKey = process.env.RESEND_API_KEY;
    const notifyEmail =
      process.env.CONTACT_NOTIFY_EMAIL || 'darelldamiri04@gmail.com';

    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey);
        const safeName = escapeHtml(senderName);
        const safeEmail = escapeHtml(senderEmail);
        const safeSubject = escapeHtml(subject);
        const safeMessage = escapeHtml(message).replace(/\n/g, '<br/>');

        await resend.emails.send({
          from: 'Darell Portfolio <onboarding@resend.dev>',
          to: [notifyEmail],
          replyTo: senderEmail,
          subject: `[Portfolio Inquiry] ${subject} — dari ${senderName}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; background-color: #ffffff;">
              <div style="background-color: #0f172a; padding: 20px 24px; color: #ffffff;">
                <p style="margin: 0; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: #38bdf8; font-weight: 700;">
                  New Portfolio Message
                </p>
                <h2 style="margin: 6px 0 0; font-size: 18px; font-weight: 700;">
                  ${safeSubject}
                </h2>
              </div>
              <div style="padding: 24px; color: #1e293b;">
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
                  <tr>
                    <td style="padding: 6px 0; color: #64748b; width: 90px;"><strong>Pengirim</strong></td>
                    <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748b;"><strong>Email</strong></td>
                    <td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #0284c7; text-decoration: none;">${safeEmail}</a></td>
                  </tr>
                </table>
                <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; font-size: 14px; line-height: 1.6; color: #334155;">
                  ${safeMessage}
                </div>
                <p style="margin-top: 20px; font-size: 12px; color: #64748b;">
                  Klik tombol <strong>Reply</strong> langsung di Gmail untuk membalas ke <strong>${safeEmail}</strong>, atau kelola di dashboard Admin.
                </p>
              </div>
            </div>
          `,
        });
      } catch (emailError) {
        // Log error saja tanpa menggagalkan respons ke pengunjung karena data sudah masuk Supabase
        console.error('Resend notification error:', emailError);
      }
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json(
      { error: 'Terjadi kesalahan pada server.' },
      { status: 500 }
    );
  }
}