import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  LayoutDashboard,
  History,
  Settings,
  LogOut,
  Mail,
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  X,
  FileText,
  Smartphone,
  CheckCircle2,
  Mic,
  Zap,
  Star,
  CreditCard,
  Target,
  Cloud,
  Cpu,
  Bell,
  Sparkles,
  Layers,
  BrainCircuit,
  MessageSquare,
  Loader2,
  Square,
  Circle,
  Pause,
  Play,
  FileEdit,
  Crown,
  Check,
  Shield,
  Palette,
  Globe,
  HelpCircle,
  Moon,
  Sun,
} from 'lucide-react';

// --- CONFIGURACIÓN GEMINI API ---
const apiKey = '';

const callGemini = async (
  prompt,
  systemInstruction = 'Eres un asistente educativo de CopyTech.'
) => {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    systemInstruction: { parts: [{ text: systemInstruction }] },
  };

  for (let i = 0; i < 5; i++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text;
    } catch (err) {
      const delay = Math.pow(2, i) * 1000;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  return 'Error al conectar con la inteligencia de CopyTech.';
};

// --- COMPONENTES DE UI ---

const RealLogo = ({ className = 'w-16 h-16' }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`${className} rounded-2xl flex items-center justify-center shadow-md overflow-hidden bg-white border border-slate-100 group relative`}
    >
      {!imgError ? (
        <img
          src="/logo-copytech.jpg"
          alt="CopyTech Logo"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="w-full h-full bg-[#1e4b7a] flex items-center justify-center relative">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <span className="text-white font-black italic text-xl tracking-tighter z-10">
            CT
          </span>
        </div>
      )}
    </div>
  );
};

const CustomInput = ({ icon: Icon, label, value, onChange, ...props }) => (
  <div className="space-y-1 w-full">
    <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">
      {label}
    </label>
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors group-focus-within:text-[#1e4b7a]">
        <Icon
          size={16}
          className="text-slate-400 group-focus-within:text-[#1e4b7a]"
        />
      </div>
      <input
        value={value}
        onChange={onChange}
        {...props}
        className="block w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm placeholder:text-slate-400 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1e4b7a]/10 focus:border-[#1e4b7a] transition-all"
      />
    </div>
  </div>
);

const Notification = ({ message, type = 'success', onClose }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-bold text-xs uppercase tracking-widest ${
      type === 'success' ? 'bg-green-500 text-white' : 'bg-[#1e4b7a] text-white'
    }`}
  >
    {type === 'success' ? <CheckCircle2 size={18} /> : <Sparkles size={18} />}
    {message}
  </motion.div>
);

// --- MODAL DE ANÁLISIS IA ---

const AIAssistantModal = ({
  isOpen,
  onClose,
  contentTitle,
  isPremium,
  onGoPremium,
  darkMode,
}) => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState('');
  const [query, setQuery] = useState('');

  const handleAction = async (type) => {
    if ((type === 'questions' || type === 'edit') && !isPremium) {
      onGoPremium();
      return;
    }

    setLoading(true);
    let prompt = '';
    if (type === 'summary')
      prompt = `Resume de forma estructurada y con puntos clave el documento titulado: ${contentTitle}.`;
    if (type === 'questions')
      prompt = `Genera 3 preguntas de repaso críticas sobre el tema: ${contentTitle}.`;
    if (type === 'edit')
      prompt = `Analiza este documento "${contentTitle}" y dime qué mejoras estructurales sugieres para convertirlo en un Word profesional.`;
    if (type === 'chat') prompt = query;

    const result = await callGemini(
      prompt,
      'Eres el asistente ✨ CopyTech AI. Ayudas a estudiantes a entender sus apuntes de forma clara y concisa.'
    );
    setResponse(result);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`${
          darkMode ? 'bg-slate-900 border border-white/10' : 'bg-white'
        } w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]`}
      >
        <div className="bg-[#1e4b7a] p-6 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/10 rounded-xl">
              <BrainCircuit size={24} />
            </div>
            <div>
              <h3 className="font-black italic text-lg tracking-tight">
                CopyTech AI Assistant ✨
              </h3>
              <p className="text-[10px] font-bold opacity-70 uppercase">
                Analizando: {contentTitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <Loader2 className="animate-spin text-[#1e4b7a] w-10 h-10" />
              <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest">
                Procesando con Gemini...
              </p>
            </div>
          ) : response ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`${
                darkMode
                  ? 'bg-slate-800 border-white/5'
                  : 'bg-slate-50 border-slate-100'
              } p-6 rounded-2xl border`}
            >
              <p
                className={`${
                  darkMode ? 'text-slate-200' : 'text-slate-700'
                } text-sm leading-relaxed whitespace-pre-wrap font-medium`}
              >
                {response}
              </p>
              {!isPremium && (
                <p className="mt-4 text-[9px] text-[#1e4b7a] font-black uppercase tracking-tighter opacity-50 text-center">
                  Mejora a Premium para funciones ilimitadas
                </p>
              )}
            </motion.div>
          ) : (
            <div className="text-center py-10 space-y-4">
              <Sparkles className="mx-auto text-blue-500 w-12 h-12" />
              <p
                className={`${
                  darkMode ? 'text-slate-300' : 'text-slate-500'
                } font-bold px-10`}
              >
                ¿Qué deseas hacer con este contenido?
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  onClick={() => handleAction('summary')}
                  className={`px-5 py-3 rounded-xl text-xs font-black border transition-all flex items-center gap-2 ${
                    darkMode
                      ? 'bg-blue-900/20 text-blue-300 border-blue-800 hover:bg-blue-900/40'
                      : 'bg-blue-50 text-[#1e4b7a] border-blue-100 hover:bg-blue-100'
                  }`}
                >
                  RESUMIR{' '}
                  <span className="bg-green-500 text-white text-[8px] px-2 py-0.5 rounded-full">
                    GRATIS
                  </span>
                </button>
                <button
                  onClick={() => handleAction('questions')}
                  className={`px-5 py-3 rounded-xl text-xs font-black border transition-all flex items-center gap-2 ${
                    darkMode
                      ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  TEST IA <Crown size={12} className="text-amber-500" />
                </button>
                <button
                  onClick={() => handleAction('edit')}
                  className={`px-5 py-3 rounded-xl text-xs font-black border transition-all flex items-center gap-2 ${
                    darkMode
                      ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  EDITAR WORD <Crown size={12} className="text-amber-500" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div
          className={`p-6 border-t ${
            darkMode
              ? 'bg-slate-900 border-white/5'
              : 'bg-slate-50 border-slate-100'
          }`}
        >
          <div className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Hazme una pregunta específica..."
              className={`w-full pl-4 pr-12 py-3 rounded-xl text-sm focus:ring-2 focus:ring-[#1e4b7a]/10 outline-none ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500'
                  : 'bg-white border-slate-200'
              }`}
              onKeyPress={(e) => e.key === 'Enter' && handleAction('chat')}
            />
            <button
              onClick={() => handleAction('chat')}
              className="absolute right-2 top-1.5 p-1.5 bg-[#1e4b7a] text-white rounded-lg hover:bg-[#255a91]"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- COMPONENTE CAPTURA ---

const CaptureSystem = ({ isOpen, onClose, isProfessor, onCaptureSuccess }) => {
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [error, setError] = useState(null);
  const [duration, setDuration] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);

  useEffect(() => {
    let interval;
    if (isOpen && isProfessor && !isPaused) {
      interval = setInterval(() => setDuration((prev) => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isOpen, isProfessor, isPaused]);

  useEffect(() => {
    let activeStream = null;
    const startMedia = async () => {
      try {
        let mediaStream;
        if (isProfessor) {
          // CAPTURA DE PANTALLA (DOCENTE): Continuará hasta que el usuario lo indique
          mediaStream = await navigator.mediaDevices.getDisplayMedia({
            video: { cursor: 'always' },
            audio: true,
          });
        } else {
          // CÁMARA (ESTUDIANTE): Para tomar una foto y digitalizar
          mediaStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
          });
        }
        activeStream = mediaStream;
        if (videoRef.current) videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);

        mediaStream.getVideoTracks()[0].onended = () => {
          handleStop();
        };
      } catch (err) {
        setError('Error de acceso a medios.');
        setTimeout(onClose, 2000);
      }
    };
    if (isOpen) startMedia();
    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isOpen, isProfessor]);

  const handleStop = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
    onClose();
    if (isProfessor) {
      onCaptureSuccess('Grabación de sesión finalizada y guardada');
    }
  };

  const takePhoto = () => {
    setIsCapturing(true);
    // Simulamos la captura de la foto para digitalizar
    setTimeout(() => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      setIsCapturing(false);
      onClose();
      onCaptureSuccess('Pizarra capturada y digitalizada con éxito ✨');
    }, 800);
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (!isOpen) return null;

  if (isProfessor) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="fixed bottom-8 right-8 z-[150] bg-slate-900 text-white rounded-[2.5rem] shadow-2xl p-6 border border-white/10 flex items-center space-x-6 min-w-[380px] backdrop-blur-xl"
      >
        <div className="relative">
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center ${
              isPaused ? 'bg-amber-500' : 'bg-red-500 animate-pulse'
            }`}
          >
            {isPaused ? (
              <Pause size={24} fill="white" />
            ) : (
              <div className="w-5 h-5 bg-white rounded-sm" />
            )}
          </div>
        </div>
        <div className="flex-1">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
            {isPaused ? 'Pausado' : 'Grabando Pantalla'}
          </p>
          <h4 className="text-xl font-black italic tracking-tighter uppercase leading-none mt-1">
            Sesión Docente
          </h4>
          <p className="text-xs font-bold text-blue-400 mt-1.5 flex items-center">
            <Mic size={12} className="mr-1" /> {formatTime(duration)}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="p-4 bg-white/10 rounded-2xl hover:bg-white/20"
          >
            {isPaused ? (
              <Play size={22} fill="white" />
            ) : (
              <Pause size={22} fill="white" />
            )}
          </button>
          <button
            onClick={handleStop}
            className="p-4 bg-red-500 text-white rounded-2xl hover:bg-red-600 shadow-lg shadow-red-500/30"
          >
            <Square size={22} fill="white" />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[150] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white p-3 bg-white/10 rounded-full hover:bg-white/20"
      >
        <X size={24} />
      </button>

      <div className="relative w-full max-w-lg">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full aspect-[3/4] bg-slate-900 rounded-[2.5rem] overflow-hidden border border-white/10 object-cover shadow-2xl"
        />
        {isCapturing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            className="absolute inset-0 bg-white z-10 rounded-[2.5rem]"
          />
        )}
      </div>

      <div className="mt-8 flex flex-col items-center">
        <button
          disabled={isCapturing}
          onClick={takePhoto}
          className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all"
        >
          <div className="w-16 h-16 border-4 border-slate-900 rounded-full flex items-center justify-center">
            <div className="w-12 h-12 bg-red-500 rounded-full" />
          </div>
        </button>
        <p className="text-white text-[10px] font-black uppercase tracking-widest mt-4">
          Tocar para Digitalizar
        </p>
      </div>
    </motion.div>
  );
};

// --- VISTAS ---

const DashboardHome = ({
  onScan,
  role,
  onGoPremium,
  isPremium,
  darkMode,
  userProfile,
}) => (
  <div className="space-y-8">
    <div className="bg-[#1e4b7a] rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform">
        <Sparkles size={120} />
      </div>
      <div className="relative z-10 space-y-2">
        <div className="inline-flex items-center bg-blue-400/20 px-3 py-1 rounded-full text-[10px] font-black tracking-widest border border-white/10 uppercase mb-2">
          {isPremium ? 'MODO PRO ACTIVO' : 'Suscripción Básica'}
        </div>
        <h2 className="text-4xl font-black italic tracking-tighter uppercase leading-none">
          Mejora tu flujo
          <br />
          con Gemini 2.5
        </h2>
        <p className="text-blue-100/70 font-medium max-w-md text-sm">
          {isPremium
            ? 'Disfrutas de Tests y Edición de Word ilimitada.'
            : 'Digitaliza pizarras, crea resúmenes gratis y obtén tests con el plan Pro.'}
        </p>
        {!isPremium && (
          <button
            onClick={onGoPremium}
            className="mt-6 bg-white text-[#1e4b7a] px-8 py-3 rounded-xl font-black text-xs shadow-lg hover:scale-105 transition-transform uppercase tracking-widest flex items-center gap-2"
          >
            DESBLOQUEAR TESTS <Crown size={14} />
          </button>
        )}
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div
        className={`${
          darkMode
            ? 'bg-slate-900 border-white/10'
            : 'bg-white border-slate-100'
        } lg:col-span-8 rounded-[3rem] p-12 shadow-xl border flex flex-col items-center text-center group hover:shadow-2xl transition-all`}
      >
        <div
          className={`w-24 h-24 rounded-[2rem] mb-6 flex items-center justify-center transition-all duration-500 ${
            darkMode
              ? 'bg-slate-800 text-blue-400 group-hover:bg-[#1e4b7a] group-hover:text-white'
              : 'bg-blue-50 text-[#1e4b7a] group-hover:bg-[#1e4b7a] group-hover:text-white'
          }`}
        >
          {role === 'professor' ? <Mic size={40} /> : <Camera size={40} />}
        </div>
        <h3
          className={`text-4xl font-black italic tracking-tighter uppercase ${
            darkMode ? 'text-slate-100' : 'text-slate-800'
          }`}
        >
          {role === 'professor' ? 'GRABAR PANTALLA' : 'CAPTURAR CLASE'}
        </h3>
        <p className="text-slate-400 font-bold max-w-sm mt-2 mb-10 uppercase text-[11px] tracking-widest">
          {role === 'professor'
            ? 'Captura tu pizarra digital y audio para generar apuntes'
            : 'Enfoca la pizarra para digitalizar el contenido'}
        </p>
        <button
          onClick={onScan}
          className="bg-[#1e4b7a] text-white px-14 py-5 rounded-2xl font-black text-lg shadow-2xl shadow-blue-900/30 flex items-center hover:scale-[1.03] transition-all"
        >
          {role === 'professor' ? 'EMPEZAR GRABACIÓN ✨' : 'TOMAR CAPTURA ✨'}{' '}
          <ChevronRight size={24} className="ml-2" />
        </button>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div
          onClick={onGoPremium}
          className="bg-slate-900 rounded-[2rem] p-8 text-white h-full relative overflow-hidden flex flex-col justify-between cursor-pointer group border border-white/5"
        >
          <Smartphone className="absolute -bottom-6 -right-6 w-40 h-40 opacity-5 rotate-12 group-hover:opacity-10 transition-all" />
          <div>
            <p className="text-amber-400 font-black text-[10px] uppercase tracking-widest mb-4">
              Novedad
            </p>
            <h4 className="text-2xl font-black italic uppercase tracking-tighter">
              Exportar a Word
            </h4>
            <p className="text-slate-400 text-xs mt-2 font-bold uppercase tracking-wider">
              Edita tus apuntes directamente con IA Pro
            </p>
          </div>
          <div className="mt-8">
            <span className="bg-white/10 px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest border border-white/5 group-hover:bg-amber-400 group-hover:text-slate-900 transition-all">
              Saber más
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const SettingsView = ({
  role,
  isPremium,
  darkMode,
  config,
  setConfig,
  onNotify,
  userProfile,
  setUserProfile,
}) => {
  const [formData, setFormData] = useState({
    name: userProfile.name,
    email: userProfile.email,
  });

  const handleSaveProfile = () => {
    setUserProfile({
      ...userProfile,
      name: formData.name,
      email: formData.email,
    });
    onNotify('Perfil Actualizado Correctamente');
  };

  const togglePref = (key) => {
    const newVal = !config[key];
    setConfig({ ...config, [key]: newVal });
    if (key === 'darkMode') {
      onNotify(`Modo ${newVal ? 'Oscuro' : 'Claro'} Activado`, 'info');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div
        className={`${
          darkMode
            ? 'bg-slate-900 border-white/10'
            : 'bg-white border-slate-100'
        } rounded-[2.5rem] shadow-xl border overflow-hidden`}
      >
        <div
          className={`p-10 border-b ${
            darkMode
              ? 'border-white/5 bg-slate-800/50'
              : 'border-slate-100 bg-slate-50/50'
          }`}
        >
          <h4
            className={`text-2xl font-black italic uppercase tracking-tighter ${
              darkMode ? 'text-white' : 'text-slate-800'
            }`}
          >
            Perfil de Usuario
          </h4>
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-1">
            Gestiona tu identidad en CopyTech
          </p>
        </div>
        <div className="p-10 space-y-8">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-[#1e4b7a] rounded-3xl flex items-center justify-center text-white relative">
              <User size={40} />
              <button
                className={`absolute -bottom-2 -right-2 p-2 rounded-xl shadow-lg text-[#1e4b7a] border hover:scale-110 transition-transform ${
                  darkMode
                    ? 'bg-slate-800 border-white/10'
                    : 'bg-white border-slate-100'
                }`}
              >
                <Camera size={16} />
              </button>
            </div>
            <div>
              <h5
                className={`text-xl font-black italic uppercase tracking-tight ${
                  darkMode ? 'text-white' : 'text-slate-800'
                }`}
              >
                {userProfile.name}
              </h5>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-wider">
                ID: CT-9921-XPR
              </p>
              <div className="flex gap-2 mt-3">
                {isPremium ? (
                  <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-lg text-[9px] font-black uppercase flex items-center gap-1 border border-amber-200">
                    <Crown size={12} /> CopyTech Pro
                  </span>
                ) : (
                  <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-3 py-1 rounded-lg text-[9px] font-black uppercase border border-slate-200 dark:border-slate-700">
                    Plan Gratuito
                  </span>
                )}
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-[9px] font-black uppercase border border-blue-200">
                  {role === 'professor' ? 'Docente' : 'Alumno'}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CustomInput
              icon={User}
              label="Nombre Completo"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <CustomInput
              icon={Mail}
              label="Email de la Universidad"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <button
            onClick={handleSaveProfile}
            className="px-8 py-3 bg-[#1e4b7a] text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg hover:bg-[#255a91] transition-all"
          >
            Guardar Cambios
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div
          className={`${
            darkMode
              ? 'bg-slate-900 border-white/10'
              : 'bg-white border-slate-100'
          } rounded-[2.5rem] p-10 shadow-xl border`}
        >
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 rounded-xl">
              <Palette size={20} />
            </div>
            <h5
              className={`text-sm font-black italic uppercase tracking-tight ${
                darkMode ? 'text-white' : 'text-slate-800'
              }`}
            >
              Preferencias
            </h5>
          </div>
          <div className="space-y-4">
            {[
              {
                id: 'darkMode',
                label: 'Modo Oscuro',
                desc: 'Adaptar interfaz para la noche',
              },
              {
                id: 'autoTrans',
                label: 'Transcripción Automática',
                desc: 'Convertir voz a texto al grabar',
              },
              {
                id: 'cloudSync',
                label: 'Guardar en la nube',
                desc: 'Sincronizar entre dispositivos',
              },
            ].map((pref) => (
              <div
                key={pref.id}
                onClick={() => togglePref(pref.id)}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                  darkMode
                    ? 'bg-slate-800 border-white/5 hover:bg-slate-700'
                    : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
                }`}
              >
                <div>
                  <p
                    className={`text-[11px] font-black uppercase tracking-tight ${
                      darkMode ? 'text-slate-200' : 'text-slate-800'
                    }`}
                  >
                    {pref.label}
                  </p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                    {pref.desc}
                  </p>
                </div>
                <div
                  className={`w-10 h-5 rounded-full relative p-1 transition-colors ${
                    config[pref.id]
                      ? 'bg-[#1e4b7a]'
                      : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                >
                  <motion.div
                    animate={{ x: config[pref.id] ? 20 : 0 }}
                    className={`w-3 h-3 rounded-full bg-white shadow-sm`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`${
            darkMode
              ? 'bg-slate-900 border-white/10'
              : 'bg-white border-slate-100'
          } rounded-[2.5rem] p-10 shadow-xl border`}
        >
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-[#1e4b7a] rounded-xl">
              <Shield size={20} />
            </div>
            <h5
              className={`text-sm font-black italic uppercase tracking-tight ${
                darkMode ? 'text-white' : 'text-slate-800'
              }`}
            >
              Seguridad
            </h5>
          </div>
          <div className="space-y-4">
            <button
              onClick={() =>
                onNotify('Solicitud de cambio enviada al correo', 'info')
              }
              className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                darkMode
                  ? 'bg-slate-800 border-white/5 hover:bg-slate-700 text-slate-200'
                  : 'bg-slate-50 border-slate-100 hover:bg-slate-100 text-slate-800'
              }`}
            >
              <span className="text-[10px] font-black uppercase">
                Cambiar Contraseña
              </span>
              <ChevronRight size={16} />
            </button>
            <button
              onClick={() => togglePref('twoFactor')}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                darkMode
                  ? 'bg-slate-800 border-white/5 hover:bg-slate-700 text-slate-200'
                  : 'bg-slate-50 border-slate-100 hover:bg-slate-100 text-slate-800'
              }`}
            >
              <span className="text-[10px] font-black uppercase">
                Autenticación en 2 pasos
              </span>
              <span
                className={`${
                  config.twoFactor
                    ? 'bg-green-100 text-green-600'
                    : 'bg-slate-200 text-slate-500'
                } px-2 py-0.5 rounded text-[8px] font-black uppercase`}
              >
                {config.twoFactor ? 'Activo' : 'Desactivado'}
              </span>
            </button>
            <button
              onClick={() =>
                onNotify('Confirmación necesaria por email', 'info')
              }
              className="w-full flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-900/20 hover:bg-red-100 transition-all text-red-600"
            >
              <span className="text-[10px] font-black uppercase">
                Borrar Cuenta
              </span>
              <X size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- APP PRINCIPAL ---

export default function App() {
  const [auth, setAuth] = useState(false);
  const [role, setRole] = useState('student');
  const [view, setView] = useState('home');
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [aiAssistant, setAiAssistant] = useState({ open: false, title: '' });
  const [isPremium, setIsPremium] = useState(false);
  const [notification, setNotification] = useState(null);

  const [userProfile, setUserProfile] = useState({
    name: 'Estudiante Demo',
    email: 'estudiante@universidad.edu',
  });

  const [config, setConfig] = useState({
    darkMode: false,
    autoTrans: false,
    cloudSync: true,
    twoFactor: true,
  });

  const notify = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  useEffect(() => {
    if (config.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [config.darkMode]);

  const handleLogin = (r) => {
    setRole(r);
    setUserProfile({
      name: r === 'professor' ? 'Prof. Martínez' : 'Estudiante Demo',
      email:
        r === 'professor'
          ? 'j.martinez@universidad.edu'
          : 'estudiante@universidad.edu',
    });
    setAuth(true);
  };

  if (!auth) return <AuthView onLogin={handleLogin} />;

  return (
    <div
      className={`min-h-screen transition-colors duration-500 flex flex-col lg:flex-row font-sans ${
        config.darkMode
          ? 'bg-slate-950 text-white'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      <AnimatePresence>
        {isScannerOpen && (
          <CaptureSystem
            isOpen={isScannerOpen}
            onClose={() => setIsScannerOpen(false)}
            isProfessor={role === 'professor'}
            onCaptureSuccess={(msg) => notify(msg)}
          />
        )}
        {aiAssistant.open && (
          <AIAssistantModal
            isOpen={aiAssistant.open}
            onClose={() => setAiAssistant({ open: false, title: '' })}
            contentTitle={aiAssistant.title}
            isPremium={isPremium}
            onGoPremium={() => {
              setAiAssistant({ open: false, title: '' });
              setView('pricing');
            }}
            darkMode={config.darkMode}
          />
        )}
        {notification && (
          <Notification
            message={notification.msg}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
      </AnimatePresence>

      <aside
        className={`w-full lg:w-72 flex flex-col z-50 transition-colors duration-500 ${
          config.darkMode
            ? 'bg-slate-900 border-r border-white/5 shadow-2xl'
            : 'bg-[#1e4b7a] text-white shadow-xl'
        }`}
      >
        <div className="p-10 flex flex-col items-center">
          <RealLogo className="w-20 h-20 mb-4" />
          <h1 className="text-2xl font-black tracking-tighter italic uppercase text-white">
            COPYTECH™
          </h1>
          {isPremium && (
            <span className="bg-amber-400 text-slate-900 text-[8px] font-black px-2 py-0.5 rounded-full mt-2 tracking-widest uppercase shadow-lg shadow-amber-400/20 animate-bounce">
              Premium
            </span>
          )}
        </div>
        <nav className="flex-1 px-6 space-y-2">
          {[
            { id: 'home', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'history', label: 'Biblioteca', icon: History },
            { id: 'pricing', label: 'Premium', icon: Crown },
            { id: 'settings', label: 'Ajustes', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center space-x-4 px-6 py-4 rounded-2xl font-black text-[11px] transition-all uppercase tracking-widest ${
                view === item.id
                  ? 'bg-white text-[#1e4b7a] shadow-2xl scale-105'
                  : 'text-blue-100/50 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon
                size={18}
                className={
                  item.id === 'pricing' && !isPremium ? 'text-amber-400' : ''
                }
              />{' '}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-8">
          <div
            onClick={() => setConfig({ ...config, darkMode: !config.darkMode })}
            className={`mb-4 p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
              config.darkMode
                ? 'bg-slate-800 border-white/10'
                : 'bg-white/10 border-white/10'
            }`}
          >
            <span className="text-[9px] font-black uppercase tracking-tighter">
              {config.darkMode ? 'Modo Noche' : 'Modo Día'}
            </span>
            {config.darkMode ? <Moon size={14} /> : <Sun size={14} />}
          </div>

          <button
            onClick={() => {
              setAuth(false);
              setIsPremium(false);
              setView('home');
            }}
            className="w-full py-4 border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-red-500/20 transition-all text-white"
          >
            <LogOut size={16} /> <span>Log Out</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 lg:p-14 overflow-y-auto">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-6">
          <div className="flex items-center space-x-6">
            <div
              className={`h-16 w-32 rounded-2xl shadow-sm border flex items-center justify-center p-3 overflow-hidden transition-colors ${
                config.darkMode
                  ? 'bg-slate-900 border-white/10'
                  : 'bg-white border-slate-100'
              }`}
            >
              <img
                src="CopyTech portada.jpg"
                alt="Logo Portada"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h2
                className={`text-3xl font-black tracking-tighter uppercase italic ${
                  config.darkMode ? 'text-white' : 'text-slate-800'
                }`}
              >
                {view === 'home'
                  ? 'Dashboard'
                  : view === 'history'
                  ? 'Biblioteca'
                  : view === 'pricing'
                  ? 'Premium'
                  : 'Ajustes'}
              </h2>
              <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest flex items-center mt-1">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />{' '}
                Servidores: Estables
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase">
                Sesión activa
              </p>
              <p
                className={`text-sm font-black uppercase italic ${
                  config.darkMode ? 'text-blue-400' : 'text-[#1e4b7a]'
                }`}
              >
                {userProfile.name}
              </p>
            </div>
            <div
              onClick={() => setView('settings')}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner relative cursor-pointer transition-colors ${
                config.darkMode
                  ? 'bg-slate-800 text-blue-400'
                  : 'bg-blue-50 text-[#1e4b7a]'
              }`}
            >
              <User size={24} />
              {isPremium && (
                <Crown
                  size={12}
                  className="absolute -top-1 -right-1 text-amber-500"
                />
              )}
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {view === 'home' && (
              <DashboardHome
                onScan={() => setIsScannerOpen(true)}
                role={role}
                onGoPremium={() => setView('pricing')}
                isPremium={isPremium}
                darkMode={config.darkMode}
                userProfile={userProfile}
              />
            )}
            {view === 'pricing' && (
              <div className="max-w-6xl mx-auto py-10">
                <div className="text-center mb-16">
                  <h3
                    className={`text-5xl font-black italic tracking-tighter uppercase ${
                      config.darkMode ? 'text-white' : 'text-[#1e4b7a]'
                    }`}
                  >
                    Planes CopyTech
                  </h3>
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-2">
                    Potencia tu estudio con Inteligencia Artificial
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  <div
                    className={`${
                      config.darkMode
                        ? 'bg-slate-900 border-white/10'
                        : 'bg-white border-slate-100'
                    } rounded-[3rem] p-10 shadow-xl border flex flex-col justify-between`}
                  >
                    <div>
                      <h4
                        className={`text-2xl font-black italic uppercase tracking-tighter ${
                          config.darkMode ? 'text-slate-100' : 'text-slate-800'
                        }`}
                      >
                        Estudiante Free
                      </h4>
                      <p
                        className={`text-4xl font-black mt-4 mb-8 ${
                          config.darkMode ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        0€
                        <span className="text-sm font-bold text-slate-400 ml-2">
                          /mes
                        </span>
                      </p>
                      <ul className="space-y-4">
                        {[
                          'Digitalización básica',
                          'Resúmenes IA ilimitados',
                          'Acceso al Hub',
                        ].map((f, i) => (
                          <li
                            key={i}
                            className={`flex items-center text-sm font-bold gap-3 ${
                              config.darkMode
                                ? 'text-slate-300'
                                : 'text-slate-600'
                            }`}
                          >
                            <Check size={18} className="text-green-500" /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      className={`w-full mt-10 py-4 border-2 rounded-2xl text-[11px] font-black uppercase text-slate-400 cursor-not-allowed ${
                        config.darkMode
                          ? 'border-slate-800'
                          : 'border-slate-100'
                      }`}
                    >
                      Plan Actual
                    </button>
                  </div>
                  <div className="bg-slate-900 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden flex flex-col justify-between border border-[#1e4b7a]/30">
                    <Crown
                      size={60}
                      className="absolute top-8 right-8 text-amber-400/20"
                    />
                    <div className="relative z-10">
                      <div className="inline-flex items-center bg-amber-400 text-slate-900 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mb-4">
                        Recomendado
                      </div>
                      <h4 className="text-2xl font-black italic text-white uppercase tracking-tighter">
                        CopyTech Pro
                      </h4>
                      <p className="text-4xl font-black mt-4 mb-8 text-white">
                        4.99€
                        <span className="text-sm font-bold text-slate-400 ml-2">
                          /mes
                        </span>
                      </p>
                      <ul className="space-y-4">
                        {[
                          'Todo lo del plan Free',
                          'Tests automáticos',
                          'Edición en Word',
                          'IA Avanzada',
                        ].map((f, i) => (
                          <li
                            key={i}
                            className="flex items-center text-sm font-bold text-blue-200 gap-3"
                          >
                            <Check size={18} className="text-amber-400" /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      onClick={() => {
                        setIsPremium(true);
                        notify('Plan Pro Activado ✨');
                      }}
                      disabled={isPremium}
                      className={`w-full mt-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl transition-all ${
                        isPremium
                          ? 'bg-green-500 text-white'
                          : 'bg-amber-400 text-slate-900 hover:scale-105'
                      }`}
                    >
                      {isPremium ? 'PRO ACTIVADO' : 'MEJORAR A PRO ✨'}
                    </button>
                  </div>
                </div>
              </div>
            )}
            {view === 'settings' && (
              <SettingsView
                role={role}
                isPremium={isPremium}
                darkMode={config.darkMode}
                config={config}
                setConfig={setConfig}
                onNotify={notify}
                userProfile={userProfile}
                setUserProfile={setUserProfile}
              />
            )}
            {view === 'history' && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {[
                  { title: 'Física Cuántica II', date: 'Ayer', pages: 12 },
                  {
                    title: 'Neurociencia Aplicada',
                    date: 'Hace 2h',
                    pages: 45,
                  },
                  { title: 'Microeconomía', date: 'Lunes', pages: 18 },
                ].map((doc, i) => (
                  <div
                    key={i}
                    className={`${
                      config.darkMode
                        ? 'bg-slate-900 border-white/10 hover:border-[#1e4b7a]'
                        : 'bg-white border-slate-100 hover:border-blue-400/30'
                    } p-8 rounded-[2.5rem] shadow-xl border transition-all group`}
                  >
                    <div
                      className={`aspect-video rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden transition-colors ${
                        config.darkMode
                          ? 'bg-slate-800 text-slate-600 group-hover:bg-blue-900/20'
                          : 'bg-slate-50 text-slate-300 group-hover:bg-blue-50'
                      }`}
                    >
                      <FileText
                        size={48}
                        className="group-hover:scale-110 group-hover:text-[#1e4b7a] transition-all"
                      />
                      <div
                        className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[9px] font-black ${
                          config.darkMode
                            ? 'bg-slate-700 text-blue-300'
                            : 'bg-white/80 text-[#1e4b7a]'
                        }`}
                      >
                        DOCX • PDF
                      </div>
                    </div>
                    <h4
                      className={`text-lg font-black uppercase italic tracking-tighter ${
                        config.darkMode ? 'text-white' : 'text-slate-800'
                      }`}
                    >
                      {doc.title}
                    </h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">
                      {doc.pages} Pág • {doc.date}
                    </p>
                    <button
                      onClick={() =>
                        setAiAssistant({ open: true, title: doc.title })
                      }
                      className="w-full mt-6 py-4 bg-[#1e4b7a] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-[#255a91] flex items-center justify-center space-x-2"
                    >
                      <BrainCircuit size={16} /> <span>Análisis IA</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

const AuthView = ({ onLogin }) => {
  const [role, setRole] = useState('student');

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        <div className="bg-[#1e4b7a] p-10 flex flex-col items-center text-white text-center">
          <RealLogo className="w-20 h-20 mb-4" />
          <h1 className="text-3xl font-black italic tracking-tighter uppercase">
            COPYTECH™
          </h1>
          <p className="text-[10px] font-bold opacity-60 uppercase tracking-[0.3em]">
            IA para Educación
          </p>
        </div>
        <div className="p-8 space-y-6">
          <div className="flex p-1 bg-slate-100 rounded-xl">
            {['student', 'professor'].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-2.5 text-[10px] font-black rounded-lg transition-all ${
                  role === r
                    ? 'bg-white text-[#1e4b7a] shadow-md'
                    : 'text-slate-400'
                }`}
              >
                {r === 'student' ? 'ESTUDIANTE' : 'PROFESOR'}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onLogin(role);
            }}
            className="space-y-4"
          >
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Email Universitario
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-3 text-slate-400"
                  size={16}
                />
                <input
                  type="email"
                  placeholder="usuario@universidad.edu"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1e4b7a]"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Contraseña
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-3 text-slate-400"
                  size={16}
                />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1e4b7a]"
                />
              </div>
            </div>
            <button className="w-full bg-[#1e4b7a] text-white py-4 rounded-2xl font-black text-sm shadow-xl flex items-center justify-center space-x-2 hover:scale-[1.02] transition-transform">
              <span>ACCEDER AL HUB</span> <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
