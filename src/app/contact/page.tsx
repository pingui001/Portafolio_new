'use client'; // Esto permite usar hooks como useState en el componente

import Navbar from '@/components/Navbar';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' }); // Limpiar formulario
      } else {
        setStatus('error');
        setErrorMsg(data.error || 'Error al enviar el mensaje');
      }
    } catch (error) {
      setStatus('error');
      setErrorMsg('Error de conexión. Intenta de nuevo.');
    }
  };

  return (
    <div>
      <header className="style1">
        <h1>Nicolas Porras - Portafolio</h1>
      </header>
      <Navbar />
      <main>
        <section id="contact" className="style2">
          <h2>Contáctame</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Nombre:</label><br />
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={status === 'loading'}
            />
            <br />
            <label htmlFor="email">Correo Electrónico:</label><br />
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={status === 'loading'}
            />
            <br />
            <label htmlFor="message">Mensaje:</label><br />
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              disabled={status === 'loading'}
            />
            <br />
            <button type="submit" className="button" disabled={status === 'loading'}>
              {status === 'loading' ? 'Enviando...' : 'Enviar'}
            </button>
          </form>

          {status === 'success' && (
            <p className="margin" style={{ color: 'green', marginTop: '10px' }}>
              ¡Mensaje enviado exitosamente! Te responderé pronto.
            </p>
          )}
          {status === 'error' && (
            <p className="margin" style={{ color: 'red', marginTop: '10px' }}>
              Error: {errorMsg}
            </p>
          )}
        </section>
      </main>
      <footer className='footer_contact'>
        <p>
          <a href="https://github.com/pingui001">GitHub</a>
        </p>
      </footer>
    </div>
  );
}