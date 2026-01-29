import React, { useState, useEffect } from 'react';
import { Send, Mic, MicOff } from 'lucide-react';
import useSpeechRecognition from '../hooks/useSpeechRecognition';

const InputArea = ({ onSendMessage, isLoading }) => {
    const [input, setInput] = useState('');
    const { text, isListening, startListening, stopListening, hasRecognition } = useSpeechRecognition();

    useEffect(() => {
        if (text) {
            setInput((prev) => (prev ? `${prev} ${text}` : text));
        }
    }, [text]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() && !isLoading) {
            onSendMessage(input);
            setInput('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <div className="p-4 bg-dark border-t border-dark-lighter">
            <form onSubmit={handleSubmit} className="max-w-4xl mx-auto relative flex items-end gap-2">
                <div className="relative flex-1 bg-dark-lighter rounded-2xl border border-slate-700 focus-within:border-primary transition-colors">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message..."
                        className="w-full bg-transparent text-white p-4 max-h-32 min-h-[56px] resize-none focus:outline-none scrollbar-hide"
                        rows={1}
                        style={{ height: 'auto', minHeight: '56px' }}
                    />
                    {hasRecognition && (
                        <button
                            type="button"
                            onClick={isListening ? stopListening : startListening}
                            className={`absolute right-3 bottom-3 p-2 rounded-full transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'text-gray-400 hover:text-white'
                                }`}
                            title={isListening ? 'Stop listening' : 'Start voice input'}
                        >
                            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                        </button>
                    )}
                </div>
                <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="p-4 rounded-full bg-primary text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-500/20"
                >
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
};

export default InputArea;
