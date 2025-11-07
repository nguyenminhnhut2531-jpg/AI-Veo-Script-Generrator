import React, { useState, useCallback, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import Loader from './components/Loader';
import JsonOutputCard from './components/JsonOutputCard';
import DialogueEditor from './components/DialogueEditor';
import VideoPreview from './components/VideoPreview';
import ProgressBar from './components/ProgressBar';
import ExportManager from './components/ExportManager';
import { generateVEOJson } from './services/geminiService';
import { useVideoAnalysis } from './hooks/useVideoAnalysis';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { DialogueLanguage, JsonSegment, ProjectData } from './types';

function App() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [videoDuration, setVideoDuration] = useState<number>(0);
  
  const [dialogueLanguage, setDialogueLanguage] = useState<DialogueLanguage>('English');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationProgress, setGenerationProgress] = useState<number>(0);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const [generatedJsons, setGeneratedJsons] = useState<JsonSegment[]>([]);
  const [currentVideoTime, setCurrentVideoTime] = useState<number>(0);

  // Custom hooks
  const {
    analysisResult,
    editableDialogues,
    isAnalyzing,
    analysisError,
    analyzeVideo,
    updateDialogue,
    resetAnalysis
  } = useVideoAnalysis();

  // LocalStorage for project persistence
  const [savedProject, setSavedProject] = useLocalStorage<ProjectData | null>('current-project', null);

  // Auto-save project data
  useEffect(() => {
    if (analysisResult && editableDialogues.length > 0) {
      const projectData: ProjectData = {
        videoName: videoFile?.name || 'unknown',
        videoDuration,
        analysisResult,
        editableDialogues,
        generatedJsons,
        dialogueLanguage,
        createdAt: savedProject?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setSavedProject(projectData);
    }
  }, [analysisResult, editableDialogues, generatedJsons, dialogueLanguage, videoDuration, videoFile?.name, savedProject?.createdAt, setSavedProject]);

  const handleFileSelect = (file: File) => {
    setVideoFile(file);
    setVideoSrc(URL.createObjectURL(file));
    resetAnalysis();
    setGeneratedJsons([]);
    setError(null);
    setGenerationProgress(0);
  };

  const handleAnalyzeVideo = async () => {
    if (!videoFile) {
      setError('Vui lòng tải video lên trước.');
      return;
    }
    
    setError(null);
    setGeneratedJsons([]);

    try {
      await analyzeVideo(videoFile, videoDuration);
    } catch (err) {
      console.error(err);
      setError(analysisError || 'Phân tích video thất bại. Vui lòng thử lại.');
    }
  };
  
  const handleDialogueChange = (segmentIndex: number, dialogueIndex: number, newText: string) => {
    updateDialogue(segmentIndex, dialogueIndex, newText);
  };

  const handleGenerateJsons = async () => {
    if (!analysisResult) {
        setError('Vui lòng phân tích video trước.');
        return;
    }

    setIsGenerating(true);
    setLoadingMessage('Đang tạo script JSON cho VEO 3...');
    setError(null);
    setGenerationProgress(0);

    try {
        const totalSegments = editableDialogues.length;
        const jsonSegments: JsonSegment[] = [];

        for (let i = 0; i < editableDialogues.length; i++) {
            const segment = editableDialogues[i];
            setLoadingMessage(`Đang tạo script cho phân đoạn ${i + 1}/${totalSegments}...`);
            
            const json = await generateVEOJson(
                analysisResult.characterProfile,
                { actions: segment.actions, dialogues: segment.dialogues },
                dialogueLanguage,
                i + 1,
                totalSegments
            );

            jsonSegments.push({
                segment: i + 1,
                json,
            });

            setGenerationProgress(((i + 1) / totalSegments) * 100);
        }

        setGeneratedJsons(jsonSegments);
        setLoadingMessage('Hoàn thành tạo script JSON!');

    } catch (err) {
        console.error(err);
        setError('Tạo script JSON thất bại. Vui lòng kiểm tra console để biết chi tiết.');
    } finally {
        setIsGenerating(false);
        setGenerationProgress(0);
    }
  };

  const clearProject = () => {
    setVideoFile(null);
    setVideoSrc(null);
    setVideoDuration(0);
    resetAnalysis();
    setGeneratedJsons([]);
    setError(null);
    setSavedProject(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              | AI - LÂN NGUYỄN | TẠO VIDEO TỪ VIDEO
            </h1>
            {savedProject && (
              <button
                onClick={clearProject}
                className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded-lg transition-colors"
                title="Xóa project hiện tại"
              >
                Làm mới
              </button>
            )}
          </div>
          <p className="text-gray-400">Tải lên video tham khảo để tạo các tập lệnh JSON nhất quán, đa phân đoạn cho việc tạo video AI.</p>
          {savedProject && (
            <p className="text-xs text-cyan-400 mt-2">
              Project: {savedProject.videoName} • Cập nhật: {new Date(savedProject.updatedAt).toLocaleString('vi-VN')}
            </p>
          )}
        </header>

        <main className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left Column: Controls & Input */}
          <div className="xl:col-span-1 space-y-6">
            <div className="bg-gray-800/50 p-6 rounded-lg shadow-2xl">
              <h2 className="text-2xl font-semibold mb-4 text-gray-200">1. Tải Video Lên</h2>
              <FileUpload onFileSelect={handleFileSelect} videoSrc={videoSrc} setVideoDuration={setVideoDuration} />
            </div>
            
            {videoFile && !analysisResult && (
              <div className="bg-gray-800/50 p-6 rounded-lg shadow-2xl">
                <button
                  onClick={handleAnalyzeVideo}
                  disabled={isAnalyzing}
                  className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-500 flex items-center justify-center"
                >
                  {isAnalyzing ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Đang phân tích...
                    </>
                  ) : (
                    'Phân Tích Video'
                  )}
                </button>
              </div>
            )}

            {analysisResult && (
              <div className="bg-gray-800/50 p-6 rounded-lg shadow-2xl space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-200">2. Cấu Hình & Tạo</h2>
                  <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-400 mb-2">Ngôn Ngữ Hội Thoại</label>
                      <div className="flex space-x-4">
                          <button onClick={() => setDialogueLanguage('English')}
                              className={`px-4 py-2 rounded-md text-sm font-medium transition ${dialogueLanguage === 'English' ? 'bg-cyan-500 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                              Tiếng Anh
                          </button>
                          <button onClick={() => setDialogueLanguage('Vietnamese')}
                              className={`px-4 py-2 rounded-md text-sm font-medium transition ${dialogueLanguage === 'Vietnamese' ? 'bg-cyan-500 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                              Tiếng Việt
                          </button>
                      </div>
                  </div>
                  
                  {isGenerating && (
                    <div className="mb-4">
                      <ProgressBar 
                        progress={generationProgress} 
                        message={loadingMessage}
                        color="purple"
                      />
                    </div>
                  )}
                  
                  <button
                      onClick={handleGenerateJsons}
                      disabled={isGenerating}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 text-white font-bold py-3 px-4 rounded-lg transition-opacity disabled:bg-gray-500 disabled:from-gray-500"
                  >
                      {isGenerating ? 'Đang tạo...' : 'Tạo Script JSON'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Middle Column: Video & Dialogue Editor */}
          <div className="xl:col-span-1 space-y-6">
            {videoSrc && analysisResult && (
              <div className="bg-gray-800/50 p-6 rounded-lg shadow-2xl">
                <h2 className="text-2xl font-semibold mb-4 text-gray-200">Video Preview</h2>
                <VideoPreview 
                  videoSrc={videoSrc}
                  videoDuration={videoDuration}
                  segments={editableDialogues}
                  onTimeUpdate={setCurrentVideoTime}
                />
              </div>
            )}

            {analysisResult && (
              <div className="bg-gray-800/50 p-6 rounded-lg shadow-2xl">
                <DialogueEditor 
                  characterProfile={analysisResult.characterProfile}
                  dialogues={editableDialogues}
                  onDialogueChange={handleDialogueChange}
                />
              </div>
            )}
          </div>

          {/* Right Column: Output & Export */}
          <div className="xl:col-span-1 space-y-6">
            <div className="bg-gray-800/50 p-6 rounded-lg shadow-2xl">
              <h2 className="text-2xl font-semibold mb-4 text-gray-200">Kết Quả</h2>
              
              {(isAnalyzing || isGenerating) && (
                <Loader message={loadingMessage} />
              )}
              
              {(error || analysisError) && (
                <div className="bg-red-900/50 border border-red-500 text-red-300 p-4 rounded-lg mb-4">
                  {error || analysisError}
                </div>
              )}
              
              <div className="space-y-4">
                {generatedJsons.map(item => (
                  <JsonOutputCard 
                    key={item.segment} 
                    title={`Phân đoạn ${item.segment} (8 giây)`} 
                    jsonString={item.json}
                  />
                ))}
              </div>
            </div>

            {generatedJsons.length > 0 && (
              <ExportManager 
                jsonSegments={generatedJsons}
                projectName={videoFile?.name?.replace(/\.[^/.]+$/, "") || 'video-script'}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
