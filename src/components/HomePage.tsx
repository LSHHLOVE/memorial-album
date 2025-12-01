import React, { useState } from 'react';
import { BackgroundMusic } from './BackgroundMusic';
import { Navigation } from './Navigation';
import { BannerPhotoWall } from './BannerPhotoWall';
import { MusicPlayer } from './MusicPlayer';
import { GratitudePage } from './GratitudePage';
import { EnlightenmentPage } from './EnlightenmentPage';
import { GuidancePage } from './GuidancePage';
import { GrowthPage } from './GrowthPage';

export const HomePage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  // 使用本地照片创建滚动照片墙
  const photos = [
    '/src/assets/images/photo-1.jpg', // 第一张图片
    '/src/assets/images/photo-2.jpg', // 第二张图片
    '/src/assets/images/photo-1.jpg', // 重复第一张图片以实现无缝循环
    '/src/assets/images/photo-2.jpg', // 重复第二张图片以实现无缝循环
  ];

  // 渲染当前页面
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'gratitude':
        return <GratitudePage />;
      case 'enlightenment':
        return <EnlightenmentPage />;
      case 'guidance':
        return <GuidancePage />;
      case 'growth':
        return <GrowthPage />;
      default:
        return null; // 显示主页
    }
  };

  // 如果不是主页，显示对应的子页面
  if (currentPage !== 'home') {
    return (
      <div className="relative">
        <BackgroundMusic />
        <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm">
          <div className="container mx-auto px-4 py-2">
            <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
          </div>
        </div>
        <div className="pt-20">
          {renderCurrentPage()}
        </div>
      </div>
    );
  }

  // 主页内容
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <BackgroundMusic />

      <div className="container mx-auto px-4 py-4 max-w-7xl">
        {/* 导航区域 - 最前面 */}
        <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />

        {/* 主标题区域 */}
        <div className="text-center py-6 animate-fade-in">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 animate-fade-in-up">
            感恩之旅，感谢有您
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 mx-auto rounded-full animate-scale-in"></div>
        </div>

        {/* 横幅式照片墙 */}
        <div className="my-8">
          <BannerPhotoWall
            photos={photos}
            className="py-6 px-4"
          />
        </div>

        {/* 音乐播放器 */}
        <div className="my-8">
          <MusicPlayer className="w-full max-w-lg mx-auto" />
        </div>

        </div>
    </div>
  );
};