'use client';

import { ArrowLeft, FileText, Clock, Phone, AlertTriangle } from 'lucide-react';

interface LegalGuidanceProps {
  onBack: () => void;
}

const legalRequirements = [
  {
    situation: '아동학대 의심',
    reportingPeriod: '즉시 (24시간 이내)',
    reportingAuthority: '아동보호전문기관, 경찰서, 시·군·구청',
    phone: '112',
    details: [
      '신체적, 정서적, 성적 학대 및 방임 의심 시 신고 의무',
      '아동복지법에 따른 법적 의무사항',
      '신고자 신원 보호 보장'
    ]
  },
  {
    situation: '자살 위험',
    reportingPeriod: '즉시',
    reportingAuthority: '정신건강위기상담전화, 119, 112',
    phone: '1393',
    details: [
      '자살 시도나 자살 위험이 임박한 경우',
      '정신건강증진법에 따른 신고',
      '생명 보호가 최우선'
    ]
  },
  {
    situation: '정신질환자 위험행동',
    reportingPeriod: '즉시',
    reportingAuthority: '정신건강센터, 경찰서',
    phone: '112',
    details: [
      '본인 또는 타인에게 위험을 가할 우려가 있는 경우',
      '정신건강증진법에 따른 신고 의무',
      '강제입원 등 법적 절차 진행 가능'
    ]
  },
  {
    situation: '가정폭력',
    reportingPeriod: '즉시',
    reportingAuthority: '가정폭력상담소, 경찰서, 여성긴급전화',
    phone: '1366',
    details: [
      '가정폭력범죄의 처벌 등에 관한 특례법에 따른 신고 의무',
      '피해자 보호와 가해자 처벌',
      '접근금지명령 등 보호조치 가능'
    ]
  }
];

const reportingSteps = [
  {
    step: '1. 즉시 신고',
    description: '관련 기관에 즉시 전화 신고',
    icon: Phone
  },
  {
    step: '2. 상황 기록',
    description: '발생 시간, 장소, 상황 등을 상세히 기록',
    icon: FileText
  },
  {
    step: '3. 증거 보전',
    description: '사진, 녹음 등 가능한 증거 수집 및 보관',
    icon: AlertTriangle
  },
  {
    step: '4. 후속 조치',
    description: '관련 기관의 지시에 따른 후속 조치 이행',
    icon: Clock
  }
];

export default function LegalGuidance({ onBack }: LegalGuidanceProps) {
  const callNumber = (number: string) => {
    if ('navigator' in window) {
      window.location.href = `tel:${number}`;
    } else {
      alert(`${number}로 전화하세요.`);
    }
  };

  return (
    <div className="min-h-screen bg-purple-50">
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
          <h1 className="text-3xl font-bold text-purple-600 mb-4">
            법적 보고 의무 및 절차
          </h1>
          <p className="text-gray-600 mb-4">
            특정 상황에서는 법적으로 관련 기관에 신고할 의무가 있습니다.
            아래 가이드를 참고하여 적절한 조치를 취하세요.
          </p>
        </div>

        <div className="grid gap-6 mb-8">
          {legalRequirements.map((req, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-800">{req.situation}</h3>
                <button
                  onClick={() => callNumber(req.phone)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 flex items-center gap-2"
                >
                  <Phone size={16} />
                  {req.phone}
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">신고 기한</p>
                  <p className="font-semibold text-red-600">{req.reportingPeriod}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">신고 기관</p>
                  <p className="font-semibold">{req.reportingAuthority}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">세부사항</p>
                <ul className="space-y-1">
                  {req.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-purple-600">•</span>
                      <span className="text-gray-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">신고 절차</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reportingSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-purple-100 text-purple-600 p-3 rounded-full w-fit mx-auto mb-3">
                    <IconComponent size={24} />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">{step.step}</h4>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="text-yellow-600" size={24} />
            <h3 className="text-lg font-semibold text-yellow-800">중요 안내사항</h3>
          </div>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-yellow-600">•</span>
              <span className="text-yellow-800">
                <strong>신고자 보호:</strong> 신고자의 신원은 법적으로 보호됩니다.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600">•</span>
              <span className="text-yellow-800">
                <strong>신고 의무:</strong> 일부 직업군은 법적 신고 의무가 있습니다.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600">•</span>
              <span className="text-yellow-800">
                <strong>응급상황:</strong> 생명이 위험한 경우 119, 112로 즉시 신고하세요.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600">•</span>
              <span className="text-yellow-800">
                <strong>증거 보전:</strong> 가능한 증거를 안전하게 보관하세요.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}