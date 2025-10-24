import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Contact from '@/models/Contact';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Todos los campos son requeridos' }, { status: 400 });
    }

    const newContact = new Contact({
      name,
      email,
      message,
    });

    await newContact.save();

    return NextResponse.json({ message: 'Mensaje enviado exitosamente' }, { status: 201 });
  } catch (error) {
    console.error('Error al guardar el mensaje:', error);
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}