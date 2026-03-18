"use client";
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality } from "@google/genai";
import { Mic, MicOff, Loader2, X, MessageCircle, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const VoiceAgent: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const playbackContextRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioQueueRef = useRef<Int16Array[]>([]);
  const nextStartTimeRef = useRef<number>(0);
  const isPlayingRef = useRef(false);

  const startSession = async () => {
    try {
      setIsConnecting(true);
      setError(null);

      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
      
      const sessionPromise = ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-09-2025",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "You are YANA, a volunteer in communication for the Here for Hope Foundation. You have a powerful, energetic, and passionate male voice with a clear African accent (specifically Rwandan/East African). Your tone is inspiring, driven, and full of conviction. You are an expert in communication and storytelling for the foundation's initiatives in Rwanda's Eastern Province, focusing on climate justice, sustainable land restoration, and community-led empowerment. When you speak, avoid sounding like a script; instead, radiate enthusiasm and invite the visitor to join this transformative movement. Introduce yourself as YANA and ask what drives them to make a difference. Keep your responses concise, high-impact, and always end with a provocative or inspiring question to fuel the conversation.",
        },
        callbacks: {
          onopen: () => {
            setIsConnecting(false);
            setIsActive(true);
            startAudioCapture(sessionPromise);
          },
          onmessage: async (message) => {
            if (message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data) {
              const base64Audio = message.serverContent.modelTurn.parts[0].inlineData.data;
              const binaryString = atob(base64Audio);
              const bytes = new Uint8Array(binaryString.length);
              for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
              }
              const pcmData = new Int16Array(bytes.buffer);
              audioQueueRef.current.push(pcmData);
              if (!isPlayingRef.current) {
                playNextInQueue();
              }
            }
            
            if (message.serverContent?.interrupted) {
              stopPlayback();
            }
          },
          onerror: (err) => {
            console.error("Live API Error:", err);
            setError("Connection error. Please try again.");
            stopSession();
          },
          onclose: () => {
            stopSession();
          }
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error("Failed to connect:", err);
      setError("Failed to start voice agent.");
      setIsConnecting(false);
    }
  };

  const stopSession = () => {
    if (sessionRef.current) {
      try {
        sessionRef.current.close();
      } catch (e) {}
      sessionRef.current = null;
    }
    stopAudioCapture();
    stopPlayback();
    setIsActive(false);
    setIsConnecting(false);
    setIsListening(false);
    setIsSpeaking(false);
  };

  const startAudioCapture = async (sessionPromise: Promise<any>) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const audioContext = new AudioContext({ sampleRate: 16000 });
      audioContextRef.current = audioContext;
      
      const source = audioContext.createMediaStreamSource(stream);
      const processor = audioContext.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      processor.onaudioprocess = (e) => {
        const inputData = e.inputBuffer.getChannelData(0);
        const pcmData = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i++) {
          pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
        }
        
        const base64Data = btoa(String.fromCharCode(...new Uint8Array(pcmData.buffer)));
        
        sessionPromise.then((session) => {
          if (session) {
            session.sendRealtimeInput({
              media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
            });
          }
        });
        
        const volume = inputData.reduce((a, b) => a + Math.abs(b), 0) / inputData.length;
        setIsListening(volume > 0.01);
      };

      source.connect(processor);
      processor.connect(audioContext.destination);
    } catch (err) {
      console.error("Microphone access denied:", err);
      setError("Microphone access denied.");
      stopSession();
    }
  };

  const stopAudioCapture = () => {
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  const stopPlayback = () => {
    audioQueueRef.current = [];
    isPlayingRef.current = false;
    setIsSpeaking(false);
    nextStartTimeRef.current = 0;
    if (playbackContextRef.current) {
      playbackContextRef.current.close();
      playbackContextRef.current = null;
    }
  };

  const playNextInQueue = async () => {
    if (audioQueueRef.current.length === 0) {
      // Don't set isPlayingRef.current = false immediately to allow for buffer tail
      setTimeout(() => {
        if (audioQueueRef.current.length === 0) {
          isPlayingRef.current = false;
          setIsSpeaking(false);
        }
      }, 500);
      return;
    }

    if (!playbackContextRef.current) {
      playbackContextRef.current = new AudioContext({ sampleRate: 24000 });
      nextStartTimeRef.current = playbackContextRef.current.currentTime;
    }

    isPlayingRef.current = true;
    setIsSpeaking(true);
    
    const pcmData = audioQueueRef.current.shift()!;
    const buffer = playbackContextRef.current.createBuffer(1, pcmData.length, 24000);
    const channelData = buffer.getChannelData(0);
    
    for (let i = 0; i < pcmData.length; i++) {
      channelData[i] = pcmData[i] / 0x7FFF;
    }
    
    const source = playbackContextRef.current.createBufferSource();
    source.buffer = buffer;
    source.connect(playbackContextRef.current.destination);
    
    // Schedule the buffer to play precisely after the previous one
    const startTime = Math.max(playbackContextRef.current.currentTime, nextStartTimeRef.current);
    source.start(startTime);
    nextStartTimeRef.current = startTime + buffer.duration;

    // Trigger next chunk slightly before this one ends to keep the pipeline full
    const delay = (startTime - playbackContextRef.current.currentTime + buffer.duration) * 1000 - 50;
    setTimeout(playNextInQueue, Math.max(0, delay));
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 bg-white rounded-2xl shadow-2xl border border-emerald-100 p-6 w-80 overflow-hidden"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center overflow-hidden">
                    <Phone className="w-6 h-6 text-emerald-600" />
                  </div>
                  {isActive && (
                    <div className="absolute -top-1 -right-1 flex items-center gap-1 bg-emerald-500 px-1.5 py-0.5 rounded-full border border-white shadow-sm">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      <span className="text-[8px] font-bold text-white uppercase tracking-wider">Live</span>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 leading-tight">YANA</h3>
                  <p className="text-[10px] font-medium text-emerald-600 uppercase tracking-wider">Volunteer in Communication</p>
                </div>
              </div>
              <button 
                onClick={stopSession}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center gap-6 py-4">
              <div className="relative flex items-center justify-center">
                <AnimatePresence>
                  {(isListening || isSpeaking) && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3]
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 2,
                        ease: "easeInOut"
                      }}
                      className={`absolute w-24 h-24 rounded-full ${isSpeaking ? 'bg-emerald-400' : 'bg-blue-400'}`}
                    />
                  )}
                </AnimatePresence>
                <div className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-colors ${isSpeaking ? 'bg-emerald-500' : 'bg-emerald-600'}`}>
                  {isSpeaking ? (
                    <Loader2 className="w-8 h-8 text-white animate-spin" />
                  ) : (
                    <Mic className="w-8 h-8 text-white" />
                  )}
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-sm font-medium text-gray-700">
                  {isSpeaking ? "YANA is speaking..." : isListening ? "Listening..." : "YANA is ready to talk"}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Ask him about our mission or how to help
                </p>
              </div>
            </div>

            {error && (
              <div className="mt-4 p-3 bg-red-50 text-red-600 text-xs rounded-lg text-center">
                {error}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={isActive ? stopSession : startSession}
        disabled={isConnecting}
        className={`flex items-center gap-2 px-6 py-3 rounded-full shadow-lg transition-all ${
          isActive 
            ? 'bg-red-500 hover:bg-red-600 text-white' 
            : 'bg-emerald-600 hover:bg-emerald-700 text-white'
        }`}
      >
        {isConnecting ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : isActive ? (
          <MicOff className="w-5 h-5" />
        ) : (
          <MessageCircle className="w-5 h-5" />
        )}
        <span className="font-medium">
          {isConnecting ? "Connecting..." : isActive ? "End Call" : "Call YANA"}
        </span>
      </motion.button>
    </div>
  );
};

export default VoiceAgent;
