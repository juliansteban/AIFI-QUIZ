import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  GraduationCap, 
  ClipboardCheck, 
  Mic, 
  Play, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ShieldAlert,
  LogOut,
  ChevronRight,
  ChevronLeft,
  Award,
  AlertCircle,
  User as UserIcon
} from 'lucide-react';
import { User, Exam, Attempt, Question, Reinforcement } from './types';

// --- API Service ---
const api = {
  login: async (username, password) => {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (!res.ok) throw new Error('Login failed');
    return res.json();
  },
  register: async (username, password) => {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    return data;
  },
  getExams: async () => {
    const res = await fetch('/api/exams');
    return res.json();
  },
  getExam: async (id) => {
    const res = await fetch(`/api/exams/${id}`);
    return res.json();
  },
  submitExam: async (id, userId, responses) => {
    const res = await fetch(`/api/exams/${id}/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, responses })
    });
    return res.json();
  },
  getAttempts: async (userId) => {
    const res = await fetch(`/api/users/${userId}/attempts`);
    return res.json();
  },
  getReinforcements: async (examId) => {
    const res = await fetch(`/api/exams/${examId}/reinforcements`);
    return res.json();
  }
};

// --- Components ---

const Login = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = isRegister 
        ? await api.register(username, password)
        : await api.login(username, password);
      onLogin(user);
    } catch (err: any) {
      setError(err.message || 'Error al procesar la solicitud');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white">
      {/* Background Split with Torn Effect (Diagonal Corner to Corner) */}
      <div className="absolute inset-0 bg-aifi-blue" />
      
      {/* Torn Paper Edge (Shadow/Highlight/Paper Core) */}
      <div 
        className="absolute inset-0 bg-white/80" 
        style={{ 
          clipPath: 'polygon(100% 0%, 100% 100%, 0% 100%, 8% 92%, 5% 85%, 18% 78%, 15% 72%, 28% 65%, 25% 58%, 38% 50%, 35% 42%, 48% 35%, 45% 28%, 58% 18%, 55% 12%, 68% 5%, 65% 0%, 100% 0%)' 
        }} 
      />

      {/* Main Red Section with Jagged Edge (Diagonal Corner to Corner) */}
      <div 
        className="absolute inset-0 bg-aifi-red" 
        style={{ 
          clipPath: 'polygon(100% 0%, 100% 100%, 0% 100%, 6% 94%, 3% 87%, 16% 80%, 13% 74%, 26% 67%, 23% 60%, 36% 52%, 33% 44%, 46% 37%, 43% 30%, 56% 20%, 53% 14%, 66% 7%, 63% 0%, 100% 0%)' 
        }} 
      />
      
      {/* Decorative Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-aifi-red/90 via-transparent to-aifi-blue/90 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 120 }}
        className="max-w-md w-full bg-white rounded-[40px] shadow-2xl p-10 border border-white/20 relative z-10 mx-4"
      >
        <div className="flex flex-col items-center mb-8">
          <h2 className="text-2xl font-black text-aifi-blue uppercase tracking-tighter">AIFI</h2>
          <p className="text-zinc-400 text-[10px] mt-1 uppercase tracking-widest font-bold">
            {isRegister ? 'Crea tu cuenta de estudiante' : 'Plataforma de Evaluación Inteligente'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">Usuario</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-zinc-100 focus:border-aifi-red outline-none transition-all font-bold"
              placeholder="Nombre de usuario"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">Contraseña</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-zinc-100 focus:border-aifi-red outline-none transition-all font-bold"
              placeholder="Tu contraseña"
              required
            />
          </div>
          {error && <p className="text-aifi-red text-sm font-bold">{error}</p>}
          <button 
            type="submit"
            className="w-full bg-aifi-red text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-red-200 active:scale-95"
          >
            {isRegister ? 'Crear Cuenta' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            className="text-aifi-blue text-sm font-black hover:text-aifi-red transition-colors uppercase tracking-tight"
          >
            {isRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate aquí'}
          </button>
        </div>
      </motion.div>
      
      {/* Background Image/Laptop Feel */}
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-10 pointer-events-none">
        <img 
          src="https://picsum.photos/seed/tech/400/400" 
          alt="Tech" 
          className="w-full h-full object-cover rounded-tl-full"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
};

const StudentDashboard = ({ user, onSelectExam, onSelectReinforcement }) => {
  const [exams, setExams] = useState<Exam[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [allReinforcements, setAllReinforcements] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'exams' | 'review' | 'grades'>('exams');

  useEffect(() => {
    api.getExams().then(setExams);
    api.getAttempts(user.id).then(setAttempts);
    
    // Fetch reinforcements for all exams to build a library
    api.getExams().then(async (examList) => {
      const reinforcementsPromises = examList.map(e => api.getReinforcements(e.id));
      const results = await Promise.all(reinforcementsPromises);
      const flatReinforcements = results.flat().map((r, idx) => ({
        ...r,
        exam_title: examList.find(e => e.id === r.exam_id)?.title
      }));
      setAllReinforcements(flatReinforcements);
    });
  }, [user.id]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Hola, {user.username}</h1>
          <p className="text-zinc-500">Bienvenido a tu panel de aprendizaje inteligente.</p>
        </div>
        <div className="flex bg-zinc-100 p-1.5 rounded-2xl border border-zinc-200 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('exams')}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'exams' ? 'bg-white text-aifi-red shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
          >
            <ClipboardCheck className="w-4 h-4" /> Exámenes
          </button>
          <button 
            onClick={() => setActiveTab('grades')}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'grades' ? 'bg-white text-aifi-red shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
          >
            <Award className="w-4 h-4" /> Calificaciones
          </button>
          <button 
            onClick={() => setActiveTab('review')}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'review' ? 'bg-white text-aifi-red shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
          >
            <Play className="w-4 h-4" /> Material de Repaso
          </button>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {activeTab === 'exams' && (
          <motion.div 
            key="exams-tab"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2 space-y-8">
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="text-aifi-red w-5 h-5" />
                  <h2 className="text-xl font-bold text-zinc-900">Exámenes Disponibles</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {exams.map(exam => (
                    <motion.div 
                      key={exam.id}
                      whileHover={{ y: -4 }}
                      className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm hover:shadow-md transition-all cursor-pointer"
                      onClick={() => onSelectExam(exam)}
                    >
                      <h3 className="font-bold text-lg mb-2 text-zinc-900">{exam.title}</h3>
                      <p className="text-zinc-500 text-sm mb-4 line-clamp-2">{exam.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium px-2 py-1 bg-red-50 text-aifi-red rounded-lg">
                          {exam.time_limit_minutes} min
                        </span>
                        <ChevronRight className="text-zinc-400 w-5 h-5" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <section className="bg-white rounded-3xl p-6 border border-zinc-200 shadow-sm">
                <h2 className="text-lg font-bold text-zinc-900 mb-4">Acceso Rápido</h2>
                <div className="space-y-3">
                  <button 
                    onClick={() => setActiveTab('grades')}
                    className="w-full flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100 hover:border-aifi-red hover:bg-red-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-red-100 rounded-xl text-aifi-red">
                        <Award className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-zinc-900">Ver Mis Notas</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-aifi-red" />
                  </button>
                  <button 
                    onClick={() => setActiveTab('review')}
                    className="w-full flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100 hover:border-aifi-red hover:bg-red-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-red-100 rounded-xl text-aifi-red">
                        <Play className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-zinc-900">Biblioteca de Repaso</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-aifi-red" />
                  </button>
                </div>
              </section>
            </div>
          </motion.div>
        )}

        {activeTab === 'grades' && (
          <motion.div 
            key="grades-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2 space-y-8">
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Award className="text-aifi-red w-5 h-5" />
                  <h2 className="text-xl font-bold text-zinc-900">Tu Historial de Calificaciones</h2>
                </div>
                <div className="bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-zinc-50 border-bottom border-zinc-200">
                        <tr>
                          <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Examen</th>
                          <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Fecha</th>
                          <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Puntaje</th>
                          <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Estado</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200">
                        {attempts.map(attempt => (
                          <tr key={attempt.id} className="hover:bg-zinc-50 transition-colors">
                            <td className="px-6 py-4 font-medium text-zinc-900">{attempt.exam_title}</td>
                            <td className="px-6 py-4 text-sm text-zinc-500">{new Date(attempt.completed_at).toLocaleDateString()}</td>
                            <td className="px-6 py-4 font-mono font-bold text-zinc-900">{attempt.score.toFixed(1)}%</td>
                            <td className="px-6 py-4">
                              {attempt.passed ? (
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                                  <CheckCircle2 className="w-3 h-3" /> Aprobado
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">
                                  <XCircle className="w-3 h-3" /> Reprobado
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                        {attempts.length === 0 && (
                          <tr>
                            <td colSpan={4} className="px-6 py-12 text-center text-zinc-500">
                              Aún no has realizado ningún examen.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <section className="bg-aifi-blue rounded-3xl p-6 text-white shadow-xl shadow-blue-200">
                <h2 className="text-xl font-bold mb-2">Resumen Académico</h2>
                <div className="space-y-4 mt-6">
                  <div className="flex justify-between items-end">
                    <span className="text-white/80 text-sm">Promedio General</span>
                    <span className="text-2xl font-bold">
                      {attempts.length > 0 ? (attempts.reduce((acc, curr) => acc + curr.score, 0) / attempts.length).toFixed(1) : '0'}%
                    </span>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-white h-full transition-all duration-1000" 
                      style={{ width: `${attempts.length > 0 ? (attempts.reduce((acc, curr) => acc + curr.score, 0) / attempts.length) : 0}%` }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="bg-white/10 p-3 rounded-2xl">
                      <p className="text-xs text-white/80">Completados</p>
                      <p className="text-xl font-bold">{attempts.length}</p>
                    </div>
                    <div className="bg-white/10 p-3 rounded-2xl">
                      <p className="text-xs text-white/80">Aprobados</p>
                      <p className="text-xl font-bold">{attempts.filter(a => a.passed).length}</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </motion.div>
        )}
        {activeTab === 'review' && (
          <motion.div 
            key="review-tab"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-8"
          >
            <section>
              <div className="flex items-center gap-2 mb-6">
                <Play className="text-aifi-red w-5 h-5" />
                <h2 className="text-xl font-bold text-zinc-900">Tu Biblioteca de Repaso</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allReinforcements.map(r => (
                  <motion.div 
                    key={r.id}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-[32px] border border-zinc-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                  >
                    <div className={`h-32 flex items-center justify-center ${r.resource_type === 'video' ? 'bg-red-50' : 'bg-blue-50'}`}>
                      {r.resource_type === 'video' ? (
                        <Play className="w-12 h-12 text-red-600" />
                      ) : (
                        <FileText className="w-12 h-12 text-blue-600" />
                      )}
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] font-bold text-aifi-red bg-red-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {r.exam_title}
                        </span>
                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                          {r.resource_type}
                        </span>
                      </div>
                      <h3 className="font-bold text-zinc-900 mb-2">{r.title}</h3>
                      <p className="text-zinc-500 text-xs mb-6 line-clamp-2 leading-relaxed">
                        {r.content}
                      </p>
                      <button 
                        onClick={() => onSelectReinforcement(r)}
                        className="mt-auto w-full bg-zinc-900 text-white py-3 rounded-2xl font-bold text-sm hover:bg-zinc-800 transition-all flex items-center justify-center gap-2"
                      >
                        {r.resource_type === 'video' ? 'Ver Clase' : 'Abrir Material'}
                      </button>
                    </div>
                  </motion.div>
                ))}
                {allReinforcements.length === 0 && (
                  <div className="col-span-full py-20 text-center bg-white rounded-[40px] border border-dashed border-zinc-200">
                    <AlertCircle className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
                    <p className="text-zinc-500 font-medium">No hay materiales de repaso disponibles aún.</p>
                  </div>
                )}
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ExamInterface = ({ examId, userId, onFinish }) => {
  const [exam, setExam] = useState<any>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<any[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [isFullScreen, setIsFullScreen] = useState(false);

  useEffect(() => {
    api.getExam(examId).then(data => {
      setExam(data);
      setTimeLeft(data.time_limit_minutes * 60);
    });

    // Anti-copy measures
    const preventDefault = (e) => e.preventDefault();
    document.addEventListener('copy', preventDefault);
    document.addEventListener('paste', preventDefault);
    document.addEventListener('contextmenu', preventDefault);

    return () => {
      document.removeEventListener('copy', preventDefault);
      document.removeEventListener('paste', preventDefault);
      document.removeEventListener('contextmenu', preventDefault);
    };
  }, [examId]);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && exam) {
      handleSubmit();
    }
  }, [timeLeft, exam]);

  const handleOptionSelect = (optionId) => {
    const newResponses = [...responses];
    const existingIndex = newResponses.findIndex(r => r.questionId === exam.questions[currentQuestionIndex].id);
    if (existingIndex > -1) {
      newResponses[existingIndex].optionId = optionId;
    } else {
      newResponses.push({ questionId: exam.questions[currentQuestionIndex].id, optionId });
    }
    setResponses(newResponses);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = () => {
          const base64Audio = reader.result;
          const newResponses = [...responses];
          const existingIndex = newResponses.findIndex(r => r.questionId === exam.questions[currentQuestionIndex].id);
          if (existingIndex > -1) {
            newResponses[existingIndex].audioUrl = base64Audio;
          } else {
            newResponses.push({ questionId: exam.questions[currentQuestionIndex].id, audioUrl: base64Audio });
          }
          setResponses(newResponses);
        };
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setIsRecording(false);
      mediaRecorder.stream.getTracks().forEach(track => track.stop());
    }
  };

  const handleSubmit = async () => {
    const result = await api.submitExam(examId, userId, responses);
    onFinish(result);
  };

  if (!exam) return <div className="flex items-center justify-center min-h-screen"><Clock className="animate-spin text-aifi-red" /></div>;

  const currentQuestion = exam.questions[currentQuestionIndex];
  const currentResponse = responses.find(r => r.questionId === currentQuestion.id);

  return (
    <div className="min-h-screen bg-zinc-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
          <div>
            <h2 className="text-xl font-bold text-zinc-900">{exam.title}</h2>
            <p className="text-zinc-500 text-sm">Pregunta {currentQuestionIndex + 1} de {exam.questions.length}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-mono font-bold ${timeLeft < 60 ? 'bg-red-50 text-red-600 animate-pulse' : 'bg-zinc-100 text-zinc-900'}`}>
              <Clock className="w-4 h-4" />
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </div>
            <button 
              onClick={handleSubmit}
              className="bg-aifi-red text-white px-6 py-2 rounded-2xl font-bold hover:bg-red-700 transition-colors"
            >
              Finalizar
            </button>
          </div>
        </header>

        <main className="bg-white rounded-3xl border border-zinc-200 shadow-sm p-8 min-h-[400px] flex flex-col">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-zinc-900 mb-6">{currentQuestion.content}</h3>
            
            {currentQuestion.multimedia_url && (
              <div className="mb-6 rounded-2xl overflow-hidden border border-zinc-100">
                {currentQuestion.multimedia_type === 'image' && (
                  <img src={currentQuestion.multimedia_url} alt="Question" className="w-full max-h-96 object-contain" referrerPolicy="no-referrer" />
                )}
                {currentQuestion.multimedia_type === 'video' && (
                  <iframe 
                    src={currentQuestion.multimedia_url} 
                    className="w-full aspect-video"
                    allowFullScreen
                  />
                )}
                {currentQuestion.multimedia_type === 'audio' && (
                  <audio controls src={currentQuestion.multimedia_url} className="w-full p-4" />
                )}
              </div>
            )}

            <div className="space-y-3">
              {currentQuestion.type === 'multiple_choice' || currentQuestion.type === 'true_false' ? (
                currentQuestion.options.map(option => (
                  <button
                    key={option.id}
                    onClick={() => handleOptionSelect(option.id)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between group ${
                      currentResponse?.optionId === option.id 
                        ? 'border-aifi-red bg-red-50 text-zinc-900' 
                        : 'border-zinc-100 hover:border-zinc-200 text-zinc-600'
                    }`}
                  >
                    <span className="font-medium">{option.content}</span>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      currentResponse?.optionId === option.id 
                        ? 'border-aifi-red bg-aifi-red' 
                        : 'border-zinc-200 group-hover:border-zinc-300'
                    }`}>
                      {currentResponse?.optionId === option.id && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                  </button>
                ))
              ) : currentQuestion.type === 'oral' ? (
                <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-zinc-200 rounded-3xl bg-zinc-50">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-all ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-aifi-red'}`}>
                    <Mic className="text-white w-10 h-10" />
                  </div>
                  <p className="text-zinc-900 font-bold mb-2">
                    {isRecording ? 'Grabando respuesta...' : 'Graba tu respuesta oral'}
                  </p>
                  <p className="text-zinc-500 text-sm mb-6">Asegúrate de hablar claro y fuerte.</p>
                  
                  <div className="flex gap-4">
                    {!isRecording ? (
                      <button 
                        onClick={startRecording}
                        className="bg-aifi-red text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-red-700 transition-colors"
                      >
                        <Play className="w-4 h-4" /> Empezar Grabación
                      </button>
                    ) : (
                      <button 
                        onClick={stopRecording}
                        className="bg-red-600 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-red-700 transition-colors"
                      >
                        <XCircle className="w-4 h-4" /> Detener Grabación
                      </button>
                    )}
                  </div>
                  
                  {currentResponse?.audioUrl && !isRecording && (
                    <div className="mt-8 p-4 bg-white rounded-2xl border border-zinc-200 flex items-center gap-4">
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Audio grabado
                      </span>
                      <audio controls src={currentResponse.audioUrl} className="h-8" />
                    </div>
                  )}
                </div>
              ) : (
                <textarea 
                  className="w-full p-6 rounded-3xl border-2 border-zinc-100 focus:border-aifi-red outline-none min-h-[200px] transition-all"
                  placeholder="Escribe tu respuesta aquí..."
                  value={currentResponse?.answerText || ''}
                  onChange={(e) => {
                    const newResponses = [...responses];
                    const existingIndex = newResponses.findIndex(r => r.questionId === currentQuestion.id);
                    if (existingIndex > -1) {
                      newResponses[existingIndex].answerText = e.target.value;
                    } else {
                      newResponses.push({ questionId: currentQuestion.id, answerText: e.target.value });
                    }
                    setResponses(newResponses);
                  }}
                />
              )}
            </div>
          </div>

          <div className="mt-auto flex justify-between pt-8 border-t border-zinc-100">
            <button
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-zinc-600 hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            >
              <ChevronLeft className="w-5 h-5" /> Anterior
            </button>
            <button
              disabled={currentQuestionIndex === exam.questions.length - 1}
              onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-aifi-red hover:bg-red-50 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            >
              Siguiente <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </main>

        <div className="mt-6 flex justify-center gap-2">
          {exam.questions.map((_, idx) => (
            <div 
              key={idx}
              className={`h-1.5 rounded-full transition-all ${
                idx === currentQuestionIndex ? 'w-8 bg-aifi-red' : 
                responses.some(r => r.questionId === exam.questions[idx].id) ? 'w-4 bg-red-200' : 'w-4 bg-zinc-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const ResultView = ({ result, examId, onBack }) => {
  const [reinforcements, setReinforcements] = useState<Reinforcement[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  useEffect(() => {
    if (!result.passed) {
      api.getReinforcements(examId).then(setReinforcements);
    }
  }, [result.passed, examId]);

  return (
    <div className="min-h-screen bg-zinc-50 p-6 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl w-full bg-white rounded-[40px] shadow-2xl border border-zinc-200 p-8 md:p-12 text-center"
      >
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${result.passed ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
          {result.passed ? <Award className="w-10 h-10" /> : <ShieldAlert className="w-10 h-10" />}
        </div>

        <h2 className="text-3xl font-bold text-zinc-900 mb-2">
          {result.passed ? '¡Excelente Trabajo!' : 'No te desanimes'}
        </h2>
        <p className="text-zinc-500 mb-8">
          Tu puntaje final en esta evaluación:
        </p>

        <div className="inline-block bg-zinc-50 px-10 py-5 rounded-3xl border border-zinc-200 mb-10">
          <span className={`text-5xl font-black ${result.passed ? 'text-emerald-600' : 'text-red-600'}`}>
            {result.score.toFixed(1)}%
          </span>
        </div>

        {result.passed ? (
          <div className="space-y-6">
            <p className="text-zinc-600 leading-relaxed max-w-md mx-auto">
              Has superado satisfactoriamente los objetivos de este examen. ¡Sigue así!
            </p>
            <button 
              onClick={onBack}
              className="bg-aifi-red text-white px-10 py-4 rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-100"
            >
              Volver al Panel
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="p-6 bg-red-50 rounded-3xl border border-red-100 text-left">
              <div className="flex items-center gap-2 mb-4">
                <Play className="text-aifi-red w-5 h-5" />
                <h3 className="font-bold text-zinc-900 text-lg">Módulo de Repaso Obligatorio</h3>
              </div>
              <p className="text-zinc-600 text-sm mb-6 leading-relaxed">
                Para ayudarte a mejorar, hemos desbloqueado las <strong>clases grabadas por tus profesores</strong> y material adicional sobre los temas del examen.
              </p>
              
              <div className="grid grid-cols-1 gap-4">
                {reinforcements.map(r => (
                  <div 
                    key={r.id} 
                    onClick={() => r.resource_type === 'video' ? setSelectedVideo(r.resource_url) : window.open(r.resource_url, '_blank')}
                    className="bg-white p-5 rounded-2xl border border-red-200 flex items-center justify-between group cursor-pointer hover:border-aifi-red hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl ${r.resource_type === 'video' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                        {r.resource_type === 'video' ? <Play className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="font-bold text-zinc-900">{r.title}</p>
                        <p className="text-xs text-zinc-500 line-clamp-1">{r.content}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-aifi-red font-bold text-sm">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                        {r.resource_type === 'video' ? 'Ver Clase' : 'Abrir'}
                      </span>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              onClick={onBack}
              className="bg-aifi-red text-white px-12 py-4 rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200"
            >
              Entendido, volver al panel
            </button>
          </div>
        )}

        {/* Video Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-12"
            >
              <div className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl">
                <button 
                  onClick={() => setSelectedVideo(null)}
                  className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-all"
                >
                  <XCircle className="w-8 h-8" />
                </button>
                <iframe 
                  src={selectedVideo} 
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const AdminDashboard = ({ user }) => {
  const [exams, setExams] = useState<Exam[]>([]);
  const [stats, setStats] = useState<any>({ totalExams: 0, totalAttempts: 0, avgScore: 0 });
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [videoPrompt, setVideoPrompt] = useState('Un profesor explicando gramática de inglés en un salón moderno, estilo cinemático');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [generationStatus, setGenerationStatus] = useState('');

  useEffect(() => {
    api.getExams().then(data => {
      setExams(data);
      setStats(prev => ({ ...prev, totalExams: data.length }));
    });
  }, []);

  const handleGenerateVideo = async () => {
    try {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
        // After opening, we proceed assuming success as per guidelines
      }

      setIsGeneratingVideo(true);
      setGenerationStatus('Iniciando generación de video con Veo AI...');
      
      const { GoogleGenAI } = await import("@google/genai");
      const ai = new GoogleGenAI({ apiKey: (process.env as any).API_KEY });
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: videoPrompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      setGenerationStatus('El video se está procesando. Esto puede tardar un par de minutos...');

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const response = await fetch(downloadLink, {
          method: 'GET',
          headers: {
            'x-goog-api-key': (process.env as any).API_KEY,
          },
        });
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setGeneratedVideoUrl(url);
        setGenerationStatus('¡Video generado con éxito!');
      }
    } catch (error: any) {
      console.error('Error generating video:', error);
      setGenerationStatus(`Error: ${error.message || 'No se pudo generar el video'}`);
      if (error.message?.includes("Requested entity was not found")) {
        setGenerationStatus("Error de API Key. Por favor, selecciona una llave válida.");
        await (window as any).aistudio.openSelectKey();
      }
    } finally {
      setIsGeneratingVideo(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <header className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Panel de Control</h1>
          <p className="text-zinc-500">Gestión de exámenes y reportes académicos.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white text-zinc-900 border border-zinc-200 px-6 py-3 rounded-2xl font-bold hover:bg-zinc-50 transition-all shadow-sm flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5" /> Crear Nuevo Examen
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">Total Exámenes</p>
          <p className="text-3xl font-black text-zinc-900">{stats.totalExams}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">Estudiantes Activos</p>
          <p className="text-3xl font-black text-zinc-900">12</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">Promedio Global</p>
          <p className="text-3xl font-black text-emerald-600">78.4%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <section>
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="text-aifi-red w-5 h-5" />
              <h2 className="text-xl font-bold text-zinc-900">Exámenes Creados</h2>
            </div>
            <div className="bg-white rounded-3xl border border-zinc-200 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-zinc-50 border-bottom border-zinc-200">
                  <tr>
                    <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Título</th>
                    <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Nota Mínima</th>
                    <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Tiempo</th>
                    <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {exams.map(exam => (
                    <tr key={exam.id} className="hover:bg-zinc-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-zinc-900">{exam.title}</td>
                      <td className="px-6 py-4 text-sm text-zinc-500">{exam.min_score}%</td>
                      <td className="px-6 py-4 text-sm text-zinc-500">{exam.time_limit_minutes} min</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="p-2 text-zinc-400 hover:text-aifi-red transition-colors">
                            <FileText className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-zinc-400 hover:text-red-600 transition-colors">
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div>
          <section className="bg-aifi-blue rounded-[32px] p-8 text-white shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <Play className="text-white/60 w-6 h-6" />
              <h2 className="text-xl font-bold">Generador de Clases IA</h2>
            </div>
            <p className="text-white/80 text-sm mb-6 leading-relaxed">
              Crea videos educativos personalizados para tus módulos de refuerzo usando inteligencia artificial.
            </p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-white/60 uppercase tracking-widest mb-2">Descripción del Video</label>
                <textarea 
                  value={videoPrompt}
                  onChange={(e) => setVideoPrompt(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-2xl p-4 text-sm text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-aifi-red transition-all min-h-[100px]"
                  placeholder="Describe qué quieres ver en el video..."
                />
              </div>

              <button 
                onClick={handleGenerateVideo}
                disabled={isGeneratingVideo}
                className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                  isGeneratingVideo 
                    ? 'bg-white/10 text-white/40 cursor-not-allowed' 
                    : 'bg-aifi-red text-white hover:bg-red-700 shadow-lg'
                }`}
              >
                {isGeneratingVideo ? (
                  <>
                    <Clock className="w-5 h-5 animate-spin" /> Generando...
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" /> Generar Video con Veo
                  </>
                )}
              </button>

              {generationStatus && (
                <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                  <p className="text-xs text-white/80 text-center italic">{generationStatus}</p>
                </div>
              )}

              {generatedVideoUrl && (
                <div className="mt-6 rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                  <video src={generatedVideoUrl} controls className="w-full" />
                  <div className="p-3 bg-white/10 text-center">
                    <button 
                      onClick={() => {
                        const a = document.createElement('a');
                        a.href = generatedVideoUrl;
                        a.download = 'clase-generada.mp4';
                        a.click();
                      }}
                      className="text-xs font-bold text-white hover:underline"
                    >
                      Descargar Video
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/20">
              <p className="text-[10px] text-white/60 leading-relaxed">
                * Requiere una API Key de Google Cloud con facturación habilitada para usar los modelos Veo.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'exam' | 'result'>('dashboard');
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [lastResult, setLastResult] = useState<any>(null);
  const [selectedReinforcement, setSelectedReinforcement] = useState<Reinforcement | null>(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('dashboard');
    setSelectedExam(null);
  };

  const startExam = (exam) => {
    setSelectedExam(exam);
    setCurrentView('exam');
  };

  const finishExam = (result) => {
    setLastResult(result);
    setCurrentView('result');
  };

  if (!user) return <Login onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-zinc-50 font-sans selection:bg-red-100 selection:text-aifi-blue">
      <nav className="bg-white border-b border-zinc-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-aifi-blue leading-none">AIFI</span>
              <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-tighter">Academia de Idiomas</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            {user.role === 'admin' && (
              <span className="text-xs font-bold text-aifi-red bg-red-50 px-2 py-1 rounded-lg uppercase tracking-wider">
                Modo Docente
              </span>
            )}
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-zinc-500 hover:text-red-600 font-medium transition-colors"
            >
              <LogOut className="w-4 h-4" /> Salir
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {currentView === 'dashboard' && (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {user.role === 'admin' ? (
              <AdminDashboard user={user} />
            ) : (
              <StudentDashboard 
                user={user} 
                onSelectExam={startExam} 
                onSelectReinforcement={(r) => setSelectedReinforcement(r)}
              />
            )}
          </motion.div>
        )}

        {currentView === 'exam' && selectedExam && (
          <motion.div 
            key="exam"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ExamInterface 
              examId={selectedExam.id} 
              userId={user.id} 
              onFinish={finishExam} 
            />
          </motion.div>
        )}

        {currentView === 'result' && selectedExam && lastResult && (
          <motion.div 
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ResultView 
              result={lastResult} 
              examId={selectedExam.id} 
              onBack={() => setCurrentView('dashboard')} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Video Modal for Library Access */}
      <AnimatePresence>
        {selectedReinforcement && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-12"
          >
            <div className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl">
              <button 
                onClick={() => setSelectedReinforcement(null)}
                className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-all"
              >
                <XCircle className="w-8 h-8" />
              </button>
              {selectedReinforcement.resource_type === 'video' ? (
                <iframe 
                  src={selectedReinforcement.resource_url} 
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full bg-white flex flex-col items-center justify-center p-12 text-center">
                  <FileText className="w-20 h-20 text-aifi-red mb-6" />
                  <h2 className="text-2xl font-bold text-zinc-900 mb-4">{selectedReinforcement.title}</h2>
                  <p className="text-zinc-500 mb-8 max-w-md">{selectedReinforcement.content}</p>
                  <button 
                    onClick={() => window.open(selectedReinforcement.resource_url, '_blank')}
                    className="bg-aifi-red text-white px-8 py-3 rounded-2xl font-bold hover:bg-red-700 transition-all"
                  >
                    Abrir en nueva pestaña
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
