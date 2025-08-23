import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';

interface AudioPlayerProps {
  audioUrl: string;
  duration: number;
  isUser?: boolean;
  onPlay?: () => void;
  onPause?: () => void;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ 
  audioUrl, 
  duration, 
  isUser = false,
  onPlay,
  onPause 
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(duration);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const updateDuration = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setAudioDuration(audio.duration);
      }
    };

    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
      onPause?.();
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', onEnded);
    };
  }, [audioUrl, onPause]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
        onPause?.();
      } else {
        await audio.play();
        setIsPlaying(true);
        onPlay?.();
      }
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = audioDuration > 0 ? (currentTime / audioDuration) * 100 : 0;

  return (
    <div className="flex items-center space-x-3 min-w-48">
      <audio ref={audioRef} src={audioUrl} preload="metadata" />
      
      {/* Play/Pause button */}
      <button
        onClick={togglePlayback}
        className="flex-shrink-0 w-8 h-8 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center transition-colors"
      >
        {isPlaying ? (
          <Pause className="w-4 h-4" />
        ) : (
          <Play className="w-4 h-4 ml-0.5" />
        )}
      </button>

      {/* Waveform and progress */}
      <div className="flex-1 flex items-center space-x-2">
        <div className="flex-1 relative">
          {/* Background waveform */}
          <div className="flex items-end space-x-0.5 h-6">
            {Array.from({ length: 20 }).map((_, i) => {
              const height = Math.random() * 16 + 4;
              const isActive = (i / 20) * 100 <= progress;
              return (
                <div
                  key={i}
                  className={`rounded-full transition-colors ${
                    isActive 
                      ? 'bg-white bg-opacity-80' 
                      : 'bg-white bg-opacity-30'
                  }`}
                  style={{
                    width: '2px',
                    height: `${height}px`
                  }}
                />
              );
            })}
          </div>
          
          {/* Progress overlay */}
          <div 
            className="absolute top-0 left-0 h-full bg-white bg-opacity-10 rounded"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {/* Time display */}
        <div className="text-xs opacity-75 min-w-10 text-right">
          {isPlaying ? formatTime(currentTime) : formatTime(audioDuration)}
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
