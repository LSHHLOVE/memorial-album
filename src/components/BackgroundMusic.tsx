import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export const BackgroundMusic: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      // 循环播放
      audio.currentTime = 0;
      audio.play().catch(console.error);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  // 自动播放逻辑
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || hasStarted) return;

    // 尝试自动播放（需要用户交互）
    const startAutoPlay = () => {
      audio.play().then(() => {
        setHasStarted(true);
        setIsPlaying(true);
      }).catch(() => {
        // 自动播放失败，等待用户交互
        console.log('自动播放被阻止，需要用户交互');
      });
    };

    // 监听用户交互后自动播放
    const handleUserInteraction = () => {
      if (!hasStarted) {
        startAutoPlay();
        document.removeEventListener('click', handleUserInteraction);
        document.removeEventListener('keydown', handleUserInteraction);
      }
    };

    document.addEventListener('click', handleUserInteraction, { once: true });
    document.addEventListener('keydown', handleUserInteraction, { once: true });

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
    };
  }, [hasStarted]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!hasStarted) {
      // 首次播放
      audio.play().then(() => {
        setHasStarted(true);
        setIsPlaying(true);
      }).catch(console.error);
    } else if (isPlaying) {
      // 暂停
      audio.pause();
      setIsPlaying(false);
    } else {
      // 恢复播放
      audio.play().catch(console.error);
      setIsPlaying(true);
    }
  };

  return (
    <>
      {/* 背景音频元素 */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
      >
        <source src="/Thankful/music/夏筠妍、赵英俊 - 我就要和你在一起 (纯音乐).mp3" type="audio/mpeg" />
        您的浏览器不支持音频元素。
      </audio>

      {/* 音乐控制按钮 */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-white/90 backdrop-blur-sm rounded-full shadow-lg p-3 flex items-center space-x-2">
          <button
            onClick={toggleMusic}
            className="p-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 text-white hover:shadow-lg transition-all duration-300"
            title={isPlaying ? "暂停音乐" : "播放音乐"}
          >
            {isPlaying ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* 播放状态指示器 */}
        {isPlaying && (
          <div className="absolute -top-2 -right-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        )}
      </div>

          </>
  );
};