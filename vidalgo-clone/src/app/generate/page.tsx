'use client';

import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Play, Loader2, Download } from 'lucide-react';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);

export default function GeneratePage() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState('');
  const [videoData, setVideoData] = useState<any>(null);

  const generateVideo = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      
      const videoPrompt = `Create a viral TikTok/YouTube Shorts script for: "${prompt}". 
      
      Include:
      - Hook (first 3 seconds)
      - Main content (engaging story/tips)
      - Call to action
      - Suggested visuals
      - Trending hashtags
      
      Format as JSON with: title, hook, content, cta, visuals, hashtags, duration`;
      
      const result = await model.generateContent(videoPrompt);
      const response = result.response;
      const text = response.text();
      
      try {
        const parsedData = JSON.parse(text);
        setVideoData(parsedData);
        setScript(text);
      } catch {
        setScript(text);
        setVideoData({
          title: prompt,
          hook: "Generated content",
          content: text,
          cta: "Follow for more!",
          visuals: ["Stock footage", "Text overlays"],
          hashtags: ["#viral", "#ai", "#content"],
          duration: "30 seconds"
        });
      }
    } catch (error) {
      console.error('Error generating video:', error);
      setScript('Error generating content. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            AI Video Generator
          </h1>
          <p className="text-gray-600">
            Describe your video idea and let AI create the perfect script
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="mb-6">
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
              Video Idea
            </label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your video idea... (e.g., '5 tips for productivity', 'funny dog compilation', 'cooking recipe for pasta')"
              className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            />
          </div>
          
          <button
            onClick={generateVideo}
            disabled={loading || !prompt.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Generate Video Script
              </>
            )}
          </button>
        </div>

        {videoData && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Generated Content</h2>
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Video Script</h3>
                <div className="space-y-4">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-red-800 mb-2">Hook (0-3s)</h4>
                    <p className="text-red-700">{videoData.hook}</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Main Content</h4>
                    <p className="text-blue-700">{videoData.content}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Call to Action</h4>
                    <p className="text-green-700">{videoData.cta}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Video Details</h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Title</h4>
                    <p className="text-gray-700">{videoData.title}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Duration</h4>
                    <p className="text-gray-700">{videoData.duration}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Suggested Visuals</h4>
                    <ul className="text-gray-700 space-y-1">
                      {videoData.visuals?.map((visual: string, index: number) => (
                        <li key={index}>• {visual}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Hashtags</h4>
                    <div className="flex flex-wrap gap-2">
                      {videoData.hashtags?.map((tag: string, index: number) => (
                        <span key={index} className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}