import { NextResponse } from 'next/server';
import { readDatabaseAsync, writeDatabaseAsync, insertInquiry, Inquiry } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, service, budget, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    const db = await readDatabaseAsync();
    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      name,
      email,
      phone: phone || '',
      company: company || '',
      service: service || 'General Inquiry',
      budget: budget || 'Not specified',
      message,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    if (!Array.isArray(db.inquiries)) {
      db.inquiries = [];
    }

    db.inquiries.unshift(newInquiry);
    await writeDatabaseAsync(db);
    await insertInquiry(newInquiry);

    return NextResponse.json({
      success: true,
      message: 'Inquiry received successfully! Our team will contact you shortly.',
      inquiry: newInquiry,
    });
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return NextResponse.json({ error: 'Server error processing inquiry' }, { status: 500 });
  }
}
