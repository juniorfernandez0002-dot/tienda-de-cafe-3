import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Send } from 'lucide-react';
import { ScrollReveal } from '../components/MotionPrimitives';
import { BrandIcon } from '../components/BrandIcons';
import { useLang } from '../context/LangContext';

export default function ContactoPage() {
  const { tr } = useLang();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Pedido D2C');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <ScrollReveal>
        <span className="text-[#E6482E] text-xs font-extrabold tracking-widest uppercase">
          ATENCIÓN DIRECTA &amp; VENTAS CORPORATIVAS
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold mt-1 mb-3">{tr('Contacto', 'Contact Us')}</h1>
        <p className="text-[#5B4A40] max-w-2xl mb-10">
          {tr(
            '¿Tienes dudas sobre tu pedido, buscas café y pasta de cacao al por mayor para tu cafetería u hotel, o quieres cotizar exportación? Escríbenos.',
            'Questions about your order, wholesale coffee & cacao paste for your café or hotel, or international export quotes? Write to us.'
          )}
        </p>
      </ScrollReveal>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Formulario */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E9E0D5] p-6 sm:p-8 shadow-sm">
          {sent ? (
            <div className="py-12 text-center flex flex-col items-center gap-3">
              <CheckCircle2 size={52} className="text-[#1B4D3E]" />
              <h2 className="font-display text-3xl font-extrabold text-[#18110E]">
                Mensaje enviado
              </h2>
              <p className="text-sm text-[#5B4A40] max-w-md">
                Gracias por escribirnos. Nuestro equipo comercial en Lima te responderá en menos de 2
                horas hábiles.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-2 px-6 py-3 rounded-xl bg-[#18110E] text-white text-xs font-extrabold cursor-pointer"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <h2 className="font-display text-2xl font-extrabold text-[#18110E]">
                Envíanos un mensaje
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#18110E] mb-1.5">
                    Nombre completo *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="w-full px-4 py-3 rounded-xl border border-[#D7C8B8] text-sm outline-none focus:border-[#E6482E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#18110E] mb-1.5">
                    Correo electrónico *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tucorreo@ejemplo.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#D7C8B8] text-sm outline-none focus:border-[#E6482E]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#18110E] mb-1.5">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+51 999 888 777"
                    className="w-full px-4 py-3 rounded-xl border border-[#D7C8B8] text-sm outline-none focus:border-[#E6482E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#18110E] mb-1.5">Motivo</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#D7C8B8] bg-white text-sm font-bold outline-none focus:border-[#E6482E]"
                  >
                    <option>Pedido D2C</option>
                    <option>Ventas Mayoristas B2B</option>
                    <option>Exportación Internacional</option>
                    <option>Soporte / Reclamaciones</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#18110E] mb-1.5">Mensaje *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntanos qué café o volumen necesitas..."
                  className="w-full px-4 py-3 rounded-xl border border-[#D7C8B8] text-sm outline-none focus:border-[#E6482E]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#E6482E] hover:bg-[#C93A22] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Send size={15} /> Enviar Mensaje
              </button>
            </form>
          )}
        </div>

        {/* Canales directos */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-[#18110E] text-[#FAF6F0] rounded-3xl p-6 flex flex-col gap-4">
            <h3 className="font-display text-2xl font-extrabold">Atención Inmediata</h3>
            <a
              href="https://wa.me/51999888777"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-[#25D366] hover:bg-[#1DA851] text-white px-4 py-3.5 font-extrabold text-sm transition-colors"
            >
              <BrandIcon name="WhatsApp" size={20} color="#FFFFFF" />
              <span>Escribir por WhatsApp (+51 999 888 777)</span>
            </a>
            <div className="flex items-start gap-3 text-sm pt-2">
              <Mail size={17} className="text-[#F4A922] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Correo Comercial</p>
                <p className="text-[#D7C8B8]">hola@kallpacafe.pe · b2b@kallpacafe.pe</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <MapPin size={17} className="text-[#F4A922] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Tostaduría &amp; Tienda Lima</p>
                <p className="text-[#D7C8B8]">Av. Larco 1150, Miraflores, Lima, Perú</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <Clock size={17} className="text-[#F4A922] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Horario de Atención</p>
                <p className="text-[#D7C8B8]">Lunes a Sábado 8:00 – 19:00 · Domingos 9:00 – 14:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
