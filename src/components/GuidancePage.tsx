import React from 'react';
import { Card } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export const GuidancePage: React.FC = () => {
  const photos = [
    '/src/assets/images/photo-1.jpg', // 使用本地照片
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-emerald-50 py-6">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* 标题区域 */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            指路之师
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-green-400 via-teal-400 to-emerald-400 mx-auto rounded-full"></div>
        </div>

        {/* 主要内容 */}
        <div className="space-y-6">
          {/* 主要感谢内容 */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-5 animate-fade-in-up">
            <div className="flex items-center mb-3">
              <FileText className="w-5 h-5 text-green-500 mr-2" />
              <h3 className="text-base font-semibold text-gray-800">悉心指导</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-sm">
              在课题研究的道路上，深深感谢您从项目申报、报告撰写到开题论证等各个环节所给予的悉心指导与宝贵建议。
              您的点拨让我在研究能力上获得了显著成长。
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
                  alt={`研究照片 ${index + 1}`}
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