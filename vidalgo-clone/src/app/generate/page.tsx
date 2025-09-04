'use client';

import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Play, Loader2, Download, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function GeneratePage() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState('');
  const [videoData, setVideoData] = useState<{
    title: string;
    hook: string;
    content: string;
    cta: string;
    visuals: string[];
    hashtags: string[];
    duration: string;
  } | null>(null);

  const generateVideo = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setScript('');
    setVideoData(null);
    
    try {
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('Gemini API key not found');
      }
      
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const videoPrompt = `Create a viral short-form video script for: "${prompt}"

Generate ONLY valid JSON with this exact structure:
{
  "title": "Catchy video title",
  "hook": "Attention-grabbing opening (3 seconds)",
  "content": "Main engaging content",
  "cta": "Strong call to action",
  "visuals": ["Visual 1", "Visual 2", "Visual 3"],
  "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3"],
  "duration": "15-60 seconds"
}

Make it engaging for TikTok/YouTube Shorts audience.`;
      
      const result = await model.generateContent(videoPrompt);
      const response = result.response;
      const text = response.text();
      
      const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      
      try {
        const parsedData = JSON.parse(cleanText);
        setVideoData(parsedData);
        setScript(cleanText);
      } catch (parseError) {
        console.error('JSON Parse Error:', parseError);
        setVideoData({
          title: `${prompt} - AI Generated`,
          hook: "Stop scrolling! This will change everything you know about " + prompt.toLowerCase(),
          content: text.slice(0, 200) + "...",
          cta: "Follow for more amazing content!",
          visuals: ["Dynamic text animations", "Engaging visuals", "Call-to-action overlay"],
          hashtags: ["#viral", "#ai", "#trending", "#fyp"],
          duration: "30 seconds"
        });
        setScript(text);
      }
    } catch (error: unknown) {
      console.error('Error generating video:', error);
      setScript(`Error: ${error instanceof Error ? error.message : 'Failed to generate content'}`);
      setVideoData(null);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <h1 className="text-4xl font-light text-black mb-2">
            Generate
          </h1>
          <p className="text-gray-600 font-light">
            Transform your ideas into viral video scripts
          </p>
        </div>

        <div className="border border-gray-200 rounded-lg p-8 mb-8">
          <div className="mb-8">
            <label htmlFor="prompt" className="block text-sm font-medium text-black mb-3">
              Describe your video idea
            </label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., '5 morning habits that changed my life', 'quick pasta recipe', 'productivity tips for students'"
              className="w-full h-32 p-4 border border-gray-300 rounded-md focus:ring-1 focus:ring-black focus:border-black resize-none text-gray-900 placeholder-gray-500"
            />
          </div>
          
          <button
            onClick={generateVideo}
            disabled={loading || !prompt.trim()}
            className="w-full bg-black hover:bg-gray-800 disabled:bg-gray-300 text-white py-3 px-6 rounded-md font-medium transition-all duration-200 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating script...
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Generate Script
              </>
            )}
          </button>
        </div>

        {script && (
          <div className="border border-gray-200 rounded-lg p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-light text-black">Generated Script</h2>
              <button className="border border-gray-300 hover:border-black text-black px-4 py-2 rounded-md font-medium transition-all duration-200 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>

            {videoData ? (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-6">
                  <div className="border-l-2 border-black pl-6">
                    <h3 className="text-lg font-medium text-black mb-2">Title</h3>
                    <p className="text-gray-700 font-light">{videoData.title}</p>
                  </div>
                  
                  <div className="border-l-2 border-gray-400 pl-6">
                    <h3 className="text-lg font-medium text-black mb-2">Hook (0-3s)</h3>
                    <p className="text-gray-700 font-light">{videoData.hook}</p>
                  </div>
                  
                  <div className="border-l-2 border-gray-400 pl-6">
                    <h3 className="text-lg font-medium text-black mb-2">Content</h3>
                    <p className="text-gray-700 font-light whitespace-pre-wrap">{videoData.content}</p>
                  </div>
                  
                  <div className="border-l-2 border-gray-400 pl-6">
                    <h3 className="text-lg font-medium text-black mb-2">Call to Action</h3>
                    <p className="text-gray-700 font-light">{videoData.cta}</p>
                  </div>
                  
                  <div className="border-l-2 border-gray-300 pl-6">
                    <h3 className="text-lg font-medium text-black mb-2">Visual Suggestions</h3>
                    <ul className="text-gray-700 font-light space-y-1">
                      {videoData.visuals?.map((visual: string, index: number) => (
                        <li key={index} className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                          {visual}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="border-l-2 border-gray-300 pl-6">
                    <h3 className="text-lg font-medium text-black mb-2">Hashtags</h3>
                    <div className="flex flex-wrap gap-2">
                      {videoData.hashtags?.map((tag: string, index: number) => (
                        <span key={index} className="text-gray-600 font-light">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="border-l-2 border-gray-300 pl-6">
                    <h3 className="text-lg font-medium text-black mb-2">Duration</h3>
                    <p className="text-gray-700 font-light">{videoData.duration}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-gray-700 font-light whitespace-pre-wrap">{script}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}