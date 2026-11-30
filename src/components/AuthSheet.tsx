import { useState } from 'react';
import { X } from 'lucide-react';
import { VitaOrb } from './VitaOrb';

interface AuthSheetProps {
  mode: 'register' | 'login';
  onClose: () => void;
  onSuccess: (payload: { name: string; email: string; mode: 'register' | 'login' }) => void;
  onSwitchMode: (mode: 'register' | 'login') => void;
}

export function AuthSheet({ mode, onClose, onSuccess, onSwitchMode }: AuthSheetProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const isRegister = mode === 'register';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    const cleanName = name.trim();

    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Ingresa un correo válido para continuar.');
      return;
    }

    if (isRegister && !cleanName) {
      setError('Cuéntanos cómo quieres que te llamemos.');
      return;
    }

    setError('');
    onSuccess({
      name: cleanName || cleanEmail.split('@')[0],
      email: cleanEmail,
      mode,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-sheet-title"
    >
      <div className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#162E27] border border-white/10 p-6 sm:p-7 shadow-2xl">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <VitaOrb size={32} module="move" />
            <span className="font-[Montserrat] text-sm font-bold tracking-[0.14em] uppercase text-[#C4CDD0]">
              INFINITY ONE
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="min-w-[48px] min-h-[48px] rounded-full flex items-center justify-center text-[#C4CDD0] hover:text-white hover:bg-[#26343A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h2
          id="auth-sheet-title"
          className="font-[Montserrat] text-2xl font-bold text-white mb-2"
        >
          {isRegister ? 'Crea tu espacio personal' : 'Bienvenido de nuevo'}
        </h2>
        <p className="text-base text-[#C4CDD0] mb-6">
          {isRegister
            ? 'Guarda tu etapa, preferencias y progreso semanal en este dispositivo.'
            : 'Retoma tus rutinas, hábitos diarios y seguimiento donde lo dejaste.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label htmlFor="auth-name" className="block text-sm font-medium text-[#C4CDD0] mb-2">
                Tu nombre
              </label>
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Valeria"
                className="w-full min-h-[50px] rounded-xl bg-[#10251F] border border-white/10 px-4 text-base text-white placeholder:text-[#C4CDD0]/50 focus:outline-none focus:border-[#B9F58F]"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-sm font-medium text-[#C4CDD0] mb-2">
              Correo electrónico
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              className="w-full min-h-[50px] rounded-xl bg-[#10251F] border border-white/10 px-4 text-base text-white placeholder:text-[#C4CDD0]/50 focus:outline-none focus:border-[#35C8C1]"
            />
          </div>

          {error && (
            <p className="text-sm text-[#F4BA68] font-medium" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[52px] rounded-full bg-[#B9F58F] hover:bg-[#c8f9a4] text-[#10251F] font-[Montserrat] font-bold text-base transition-transform active:scale-[0.98] mt-2"
          >
            {isRegister ? 'Continuar y personalizar' : 'Entrar a mi inicio'}
          </button>
        </form>

        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => onSwitchMode(isRegister ? 'login' : 'register')}
            className="min-h-[48px] px-4 text-base text-[#C4CDD0] hover:text-white transition-colors"
          >
            {isRegister ? (
              <>
                ¿Ya tienes cuenta?{' '}
                <span className="text-[#35C8C1] font-semibold">Inicia sesión</span>
              </>
            ) : (
              <>
                ¿Aún no tienes perfil?{' '}
                <span className="text-[#B9F58F] font-semibold">Regístrate</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
