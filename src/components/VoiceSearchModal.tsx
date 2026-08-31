import { useState, useEffect, useRef } from 'react';
import { X, Mic, MicOff, Sparkles, ArrowRight, Volume2 } from 'lucide-react';
import { Language } from '../types';

interface Props {
  language: Language;
  onClose: () => void;
  onApplyQuery: (trade: string, locality: string, queryText: string) => void;
}

export const VoiceSearchModal = ({ language, onClose, onApplyQuery }: Props) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [aiResult, setAiResult] = useState<any | null>(null);
  const [recognitionSupported, setRecognitionSupported] = useState(true);

  const recognitionRef = useRef<any>(null);

  const sampleVoicePrompts = [
    { text: 'मुझे कल सुबह 2 राजमिस्त्री चाहिए धामणकर नाका पर', lang: 'hi' },
    { text: 'मला उद्या 1 इलेक्ट्रीशियन आणि 1 मदतनीस पाहिजे', lang: 'mr' },
    { text: 'Need 2 painters for 2 days in Narpoli', lang: 'en' },
    { text: '1 tile mistri for kitchen bathroom work', lang: 'en' },
  ];

  useEffect(() => {
    // Check speech recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : language === 'gu' ? 'gu-IN' : 'en-IN';

      recognition.onresult = (event: any) => {
        const text = Array.from(event.results)
          .map((r: any) => r[0].transcript)
          .join('');
        setTranscript(text);
      };

      recognition.onerror = (e: any) => {
        console.warn('Speech recognition error:', e);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setRecognitionSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [language]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in this browser. You can click on the sample queries below.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setAiResult(null);
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleProcessQuery = async (queryText: string) => {
    if (!queryText.trim()) return;
    setIsProcessing(true);
    try {
      const res = await fetch('/api/ai/match-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText, language }),
      });
      const data = await res.json();
      if (data && data.result) {
        setAiResult(data.result);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApply = () => {
    if (aiResult) {
      onApplyQuery(
        aiResult.intendedTrade === 'All' ? '' : aiResult.intendedTrade,
        aiResult.extractedLocality === 'Any' ? '' : aiResult.extractedLocality,
        transcript
      );
      onClose();
    } else if (transcript) {
      onApplyQuery('', '', transcript);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center">
              <Mic size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold">Voice Search (बोलकर खोजें)</h2>
              <p className="text-xs text-slate-400">Speak in Hindi, Marathi or English</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 text-center space-y-5">
          {/* Big Mic Button */}
          <div className="flex justify-center">
            <button
              onClick={toggleListening}
              className={`relative h-24 w-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                isListening
                  ? 'bg-red-600 text-white shadow-xl shadow-red-500/50 scale-110 animate-pulse'
                  : 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-lg shadow-amber-500/25'
              }`}
            >
              {isListening ? <MicOff size={36} /> : <Mic size={36} />}
              {isListening && (
                <span className="absolute -bottom-7 text-xs font-bold text-red-600">
                  Listening... बोलिए
                </span>
              )}
            </button>
          </div>

          {/* Transcript display */}
          <div className="min-h-[60px] bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex items-center justify-center text-xs sm:text-sm text-slate-800 font-medium">
            {transcript ? (
              `"${transcript}"`
            ) : isListening ? (
              <span className="text-slate-400 italic">Say your requirement, e.g., "Need 2 masons near Dhamanker Naka"...</span>
            ) : (
              <span className="text-slate-400">Tap microphone above or select sample query below</span>
            )}
          </div>

          {/* If text is captured, trigger AI Parse button */}
          {transcript && !aiResult && (
            <button
              onClick={() => handleProcessQuery(transcript)}
              disabled={isProcessing}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs"
            >
              <Sparkles size={14} className="text-amber-400" />
              <span>{isProcessing ? 'Analyzing Query with AI...' : 'Match Workers for this Query'}</span>
            </button>
          )}

          {/* AI Result Card */}
          {aiResult && (
            <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-200 text-left space-y-2 text-xs">
              <p className="font-bold text-slate-900">{aiResult.friendlyResponse}</p>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-700">
                <div>
                  <span className="text-slate-500">Trade:</span>{' '}
                  <span className="font-bold">{aiResult.intendedTrade}</span>
                </div>
                <div>
                  <span className="text-slate-500">Stand/Area:</span>{' '}
                  <span className="font-bold">{aiResult.extractedLocality}</span>
                </div>
                <div>
                  <span className="text-slate-500">Urgency:</span>{' '}
                  <span className="font-bold">{aiResult.urgency}</span>
                </div>
              </div>
              <button
                onClick={handleApply}
                className="w-full mt-2 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5"
              >
                <span>Apply Filters & View Workers</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}

          {/* Sample Vernacular Prompts */}
          <div className="text-left">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
              Try Sample Voice Queries:
            </span>
            <div className="space-y-1.5">
              {sampleVoicePrompts.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setTranscript(p.text);
                    handleProcessQuery(p.text);
                  }}
                  className="w-full text-left text-xs bg-slate-50 hover:bg-amber-50 hover:border-amber-300 p-2.5 rounded-xl border border-slate-200 text-slate-700 transition-colors flex items-center justify-between"
                >
                  <span>"{p.text}"</span>
                  <Volume2 size={13} className="text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
