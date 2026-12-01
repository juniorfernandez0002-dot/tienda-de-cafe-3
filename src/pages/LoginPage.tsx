import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, Mail } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@kallpacafe.pe');
  const [password, setPassword] = useState('kallpa2026');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
              Acceso Corporativo
            </span>
            <h1 className="text-xl font-extrabold text-slate-900 mt-0.5">KALLPA ERP &amp; CRM</h1>
          </div>
          <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono-num font-bold text-slate-600">
            v2.4
          </span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Correo corporativo
            </label>
            <div className="relative">
              <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Contraseña</label>
            <div className="relative">
              <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer transition-colors mt-1"
          >
            Iniciar Sesión
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-400 font-mono-num">Demo pre-cargada</span>
          <Link
            to="/"
            className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-blue-600"
          >
            <ArrowLeft size={13} /> Volver a la tienda
          </Link>
        </div>
      </div>
    </div>
  );
}
