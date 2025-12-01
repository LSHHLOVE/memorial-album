import React from 'react';
import { Card } from '@/components/ui/card';
import { Music } from 'lucide-react';

export const GrowthPage: React.FC = () => {
  const photos = [
    '/src/assets/images/photo-2.jpg', // 使用本地照片
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 py-6">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* 标题区域 */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            成长之乐
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 mx-auto rounded-full"></div>
        </div>

        {/* 主要内容 */}
        <div className="space-y-6">
          {/* 主要感谢内容 */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-5 animate-fade-in-up">
            <div className="flex items-center mb-3">
              <Music className="w-5 h-5 text-pink-500 mr-2" />
              <h3 className="text-base font-semibold text-gray-800">全面发展</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-sm">
              感谢部门支持我们全面发展，营造了活跃的文艺氛围。
              参与文艺晚会、学习舞蹈等经历，不仅丰富了工作生活，
              也让我在身心愉悦中不断进步。
            </p>
          </Card>

          {/* 照片展示 */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {photos.map((photo, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-400 mx-auto max-w-xl"
              >
                <img
                  src={photo}
                  alt={`文艺照片 ${index + 1}`}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};