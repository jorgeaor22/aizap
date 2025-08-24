import React, { useEffect, useState } from 'react';
import { Square, Trash2 } from 'lucide-react';

interface RecordingVisualizerProps {
  isRecording: boolean;
  recordingTime: number;
  onStop: () => void;
  onCancel: () => void;
}

const RecordingVisualizer: React.FC<RecordingVisualizerProps> = ({
  isRecording,
  recordingTime,
  onStop,
  onCancel
}) => {
  const [waveformData, setWaveformData] = useState<number[]>([]);

  useEffect(() => {
    if (!isRecording) {
      setWaveformData([]);
      return;
    }

    const interval = setInterval(() => {
      setWaveformData(prev => {
        const newData = [...prev, Math.random() * 20 + 5];
        return newData.slice(-30); // Keep only last 30 values
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isRecording]);

  const formatRecordingTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isRecording) return null;

  return (
    <div className="bg-red-600 rounded-lg p-3 flex items-center justify-between animate-pulse">
      <div className="flex items-center space-x-3 flex-1">
        {/* Recording indicator */}
        <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
        
        {/* Waveform visualization */}
        <div className="flex items-end space-x-0.5 flex-1 max-w-40">
          {waveformData.map((height, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-80 rounded-full transition-all duration-100"
              style={{
                width: '2px',
                height: `${height}px`
              }}
            />
          ))}
          {/* Fill remaining space with minimal bars */}
          {Array.from({ length: Math.max(0, 30 - waveformData.length) }).map((_, index) => (
            <div
              key={`fill-${index}`}
              className="bg-white bg-opacity-30 rounded-full"
              style={{
                width: '2px',
                height: '4px'
              }}
            />
          ))}
        </div>
        
        {/* Recording time */}
        <div className="text-white font-medium text-sm min-w-12">
          {formatRecordingTime(recordingTime)}
        </div>
      </div>

      {/* Control buttons */}
      <div className="flex items-center space-x-2 ml-3">
        <button
          onClick={onCancel}
          className="p-1.5 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
          title="Cancelar gravação"
        >
          <Trash2 className="w-4 h-4 text-white" />
        </button>
        <button
          onClick={onStop}
          className="p-1.5 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
          title="Parar gravação"
        >
          <Square className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
};

export default RecordingVisualizer;
