'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Play, Pause, Phone, AlertCircle } from 'lucide-react';

interface EmergencyGuideProps {
  scenarioId: string;
  onBack: () => void;
}

const emergencyData = {
  seizure: {
    title: '발작 대응 가이드',
    steps: [
      {
        title: '1. 안전 확보',
        content: '주변 위험물을 제거하고 환자를 안전한 곳으로 이동시킵니다.',
        details: '날카로운 물건, 가구 모서리 등을 치우고 바닥에 부드러운 것을 깔아줍니다.'
      },
      {
        title: '2. 호흡 확인',
        content: '기도를 확보하고 호흡을 확인합니다.',
        details: '고개를 옆으로 돌려 구토물이 기도로 들어가지 않도록 합니다.'
      },
      {
        title: '3. 시간 측정',
        content: '발작 지속 시간을 측정합니다.',
        details: '5분 이상 지속되면 즉시 119에 신고합니다.'
      },
      {
        title: '4. 관찰 및 기록',
        content: '발작 양상을 관찰하고 기록합니다.',
        details: '의료진에게 전달할 수 있도록 발작 시작 시간, 지속 시간, 양상을 기록합니다.'
      }
    ],
    warnings: [
      '절대 입에 무엇을 물리지 마세요',
      '발작 중인 사람을 억지로 잡거나 움직이지 마세요',
      '의식을 잃은 상태에서 물이나 약을 주지 마세요'
    ]
  },
  'self-harm': {
    title: '자해 대응 가이드',
    steps: [
      {
        title: '1. 즉시 안전 확보',
        content: '자해 도구를 안전하게 제거합니다.',
        details: '침착하게 접근하여 위험한 물건을 치우되, 무력으로 빼앗지 않습니다.'
      },
      {
        title: '2. 응급처치',
        content: '출혈이 있다면 지혈과 상처 처치를 합니다.',
        details: '깨끗한 천으로 상처를 압박하여 지혈하고, 심각한 경우 119에 신고합니다.'
      },
      {
        title: '3. 심리적 지지',
        content: '침착하게 대화하며 심리적 안정을 도모합니다.',
        details: '비난하지 않고 이해하려는 태도로 대화합니다.'
      },
      {
        title: '4. 전문가 연결',
        content: '정신건강 전문가나 상담사와 연결합니다.',
        details: '24시간 상담 핫라인이나 가까운 정신건강센터에 연락합니다.'
      }
    ],
    warnings: [
      '혼자 두지 마세요',
      '자해 도구가 될 수 있는 물건들을 치워주세요',
      '비난하거나 판단하지 마세요'
    ]
  },
  aggression: {
    title: '공격성 행동 대응 가이드',
    steps: [
      {
        title: '1. 거리 유지',
        content: '안전한 거리를 유지하며 탈출로를 확보합니다.',
        details: '팔 길이의 1.5배 이상 거리를 두고, 출입구 쪽에 위치합니다.'
      },
      {
        title: '2. 차분한 대응',
        content: '침착하고 낮은 목소리로 대화합니다.',
        details: '눈을 직시하지 않고, 손을 보이게 하여 위협적이지 않음을 표현합니다.'
      },
      {
        title: '3. 자극 요인 제거',
        content: '공격성을 유발하는 요인을 파악하고 제거합니다.',
        details: '소음, 밝은 빛, 군중 등을 피하고 조용한 환경을 만듭니다.'
      },
      {
        title: '4. 도움 요청',
        content: '필요시 즉시 도움을 요청합니다.',
        details: '상황이 통제되지 않으면 112나 119에 신고합니다.'
      }
    ],
    warnings: [
      '절대 등을 돌리지 마세요',
      '갑작스러운 움직임을 피하세요',
      '물리적 제압은 전문가에게 맡기세요'
    ]
  }
};

export default function EmergencyGuide({ scenarioId, onBack }: EmergencyGuideProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const data = emergencyData[scenarioId as keyof typeof emergencyData];

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ko-KR';
      speechSynthesis.speak(utterance);
      setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
    }
  };

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      setIsPlaying(false);
    }
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      stopSpeech();
    } else {
      const currentStepData = data.steps[currentStep];
      speakText(`${currentStepData.title}. ${currentStepData.content}. ${currentStepData.details}`);
    }
  };

  const callEmergency = (number: string) => {
    if ('navigator' in window && 'share' in navigator) {
      window.location.href = `tel:${number}`;
    } else {
      alert(`응급상황입니다. ${number}로 전화하세요.`);
    }
  };

  if (!data) {
    return <div>잘못된 시나리오입니다.</div>;
  }

  return (
    <div className="min-h-screen bg-red-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
            <span>뒤로가기</span>
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-red-600 mb-4">{data.title}</h1>

          <div className="flex gap-4 mb-6">
            <button
              onClick={() => callEmergency('119')}
              className="flex-1 bg-red-500 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-red-600"
            >
              <Phone size={20} />
              119 신고
            </button>
            <button
              onClick={() => callEmergency('112')}
              className="flex-1 bg-blue-500 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-blue-600"
            >
              <Phone size={20} />
              112 신고
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">
              단계 {currentStep + 1} / {data.steps.length}
            </h2>
            <button
              onClick={handlePlayPause}
              className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
          </div>

          <div className="mb-4">
            <div className="bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / data.steps.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">{data.steps[currentStep].title}</h3>
            <p className="text-gray-700 mb-3">{data.steps[currentStep].content}</p>
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-blue-800">{data.steps[currentStep].details}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg disabled:opacity-50"
            >
              이전
            </button>
            <button
              onClick={() => setCurrentStep(Math.min(data.steps.length - 1, currentStep + 1))}
              disabled={currentStep === data.steps.length - 1}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:opacity-50"
            >
              다음
            </button>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="text-yellow-600" size={24} />
            <h3 className="text-lg font-semibold text-yellow-800">주의사항</h3>
          </div>
          <ul className="space-y-2">
            {data.warnings.map((warning, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span className="text-yellow-800">{warning}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}