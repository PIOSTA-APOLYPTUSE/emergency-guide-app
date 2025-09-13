'use client';

import { useState } from 'react';
import { AlertTriangle, Phone, Shield, FileText, Volume2, Zap } from 'lucide-react';
import EmergencyGuide from './components/EmergencyGuide';
import LegalGuidance from './components/LegalGuidance';
import EmergencyContacts from './components/EmergencyContacts';

const emergencyScenarios = [
  {
    id: 'seizure',
    title: '발작 대응',
    icon: Zap,
    color: 'bg-red-500',
    description: '간질 발작 및 경련성 발작 대응 가이드'
  },
  {
    id: 'self-harm',
    title: '자해 대응',
    icon: Shield,
    color: 'bg-orange-500',
    description: '자해 위험 상황 즉시 대응 매뉴얼'
  },
  {
    id: 'aggression',
    title: '공격성 행동',
    icon: AlertTriangle,
    color: 'bg-yellow-500',
    description: '폭력적 행동 및 공격성 대응 가이드'
  }
];

export default function Home() {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [showLegalGuidance, setShowLegalGuidance] = useState(false);
  const [showContacts, setShowContacts] = useState(false);

  if (selectedScenario) {
    return <EmergencyGuide
      scenarioId={selectedScenario}
      onBack={() => setSelectedScenario(null)}
    />;
  }

  if (showLegalGuidance) {
    return <LegalGuidance onBack={() => setShowLegalGuidance(false)} />;
  }

  if (showContacts) {
    return <EmergencyContacts onBack={() => setShowContacts(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            응급 대처 시나리오 가이드
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            발작, 자해, 공격성 행동 등 위기 상황별 전문 대응 매뉴얼과
            즉시 연락망 호출 기능을 제공합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {emergencyScenarios.map((scenario) => {
            const IconComponent = scenario.icon;
            return (
              <div
                key={scenario.id}
                onClick={() => setSelectedScenario(scenario.id)}
                className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`${scenario.color} text-white p-3 rounded-full w-fit mb-4`}>
                  <IconComponent size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {scenario.title}
                </h3>
                <p className="text-gray-600">
                  {scenario.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div
            onClick={() => setShowContacts(true)}
            className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-shadow duration-300"
          >
            <div className="bg-green-500 text-white p-3 rounded-full w-fit mb-4">
              <Phone size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              즉시 연락망
            </h3>
            <p className="text-gray-600">
              응급상황 시 바로 연락할 수 있는 전화번호 모음
            </p>
          </div>

          <div
            onClick={() => setShowLegalGuidance(true)}
            className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-shadow duration-300"
          >
            <div className="bg-purple-500 text-white p-3 rounded-full w-fit mb-4">
              <FileText size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              법적 보고 의무
            </h3>
            <p className="text-gray-600">
              상황별 법적 보고 의무 및 절차 안내
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="bg-blue-50 rounded-lg p-4 inline-flex items-center gap-2">
            <Volume2 className="text-blue-600" size={20} />
            <span className="text-blue-800 font-medium">
              모든 가이드는 음성 안내를 지원합니다
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
