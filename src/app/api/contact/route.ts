import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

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

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { error: dbError } = await supabase.from('contact_messages').insert([
      {
        sender_name: senderName.slice(0, 120),
        sender_email: senderEmail.slice(0, 160),
        subject: subject.slice(0, 120),
        message: message.slice(0, 3000),
      },
    ]);

    if (dbError) {
      return NextResponse.json(
        { error: 'Gagal menyimpan pesan ke database.' },
        { status: 500 }
      );
    }

    // Opsional: Kirim notifikasi ke email pribadi jika RESEND_API_KEY dikonfigurasi
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + resendKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: ['darelldamiri04@gmail.com'],
          reply_to: senderEmail,
          subject: '[Portfolio] ' + subject + ' — dari ' + senderName,
          text:
            'Nama: ' +
            senderName +
            '\nEmail: ' +
            senderEmail +
            '\nTopik: ' +
            subject +
            '\n\nPesan:\n' +
            message,
        }),
      }).catch(() => {
        // Jangan gagalkan respons sukses jika email provider sedang timeout
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat memproses permintaan.' },
      { status: 500 }
    );
  }
}