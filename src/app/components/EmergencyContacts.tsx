'use client';

import { ArrowLeft, Phone, Clock, MapPin, Heart } from 'lucide-react';

interface EmergencyContactsProps {
  onBack: () => void;
}

const emergencyNumbers = [
  {
    category: '생명구조',
    contacts: [
      {
        name: '종합상황실 (응급의료)',
        number: '119',
        description: '화재, 구조, 구급',
        available: '24시간',
        icon: '🚨'
      },
      {
        name: '경찰신고센터',
        number: '112',
        description: '범죄신고, 치안',
        available: '24시간',
        icon: '👮'
      }
    ]
  },
  {
    category: '정신건강',
    contacts: [
      {
        name: '생명의전화',
        number: '1588-9191',
        description: '자살예방 상담',
        available: '24시간',
        icon: '💚'
      },
      {
        name: '정신건강 위기상담전화',
        number: '1393',
        description: '정신건강 위기상담',
        available: '24시간',
        icon: '🧠'
      },
      {
        name: '청소년전화',
        number: '1388',
        description: '청소년 상담',
        available: '24시간',
        icon: '👥'
      }
    ]
  },
  {
    category: '사회복지',
    contacts: [
      {
        name: '여성긴급전화',
        number: '1366',
        description: '가정폭력, 성폭력 상담',
        available: '24시간',
        icon: '👩'
      },
      {
        name: '아동학대신고',
        number: '112',
        description: '아동학대 신고 및 상담',
        available: '24시간',
        icon: '👶'
      },
      {
        name: '노인학대신고',
        number: '1389',
        description: '노인학대 신고 및 상담',
        available: '24시간',
        icon: '👴'
      }
    ]
  },
  {
    category: '의료응급',
    contacts: [
      {
        name: '응급의료정보센터',
        number: '1339',
        description: '응급실 안내, 응급처치법',
        available: '24시간',
        icon: '🏥'
      },
      {
        name: '중독정보센터',
        number: '1588-7129',
        description: '중독사고 상담',
        available: '24시간',
        icon: '☣️'
      }
    ]
  }
];

const quickActions = [
  {
    title: '즉시 구급차 호출',
    number: '119',
    color: 'bg-red-500',
    description: '생명이 위험한 응급상황'
  },
  {
    title: '경찰 신고',
    number: '112',
    color: 'bg-blue-500',
    description: '폭력, 범죄 상황'
  },
  {
    title: '자살예방 상담',
    number: '1588-9191',
    color: 'bg-green-500',
    description: '자살 위험 상황'
  }
];

export default function EmergencyContacts({ onBack }: EmergencyContactsProps) {
  const callNumber = (number: string, name: string) => {
    if ('navigator' in window) {
      const confirmed = confirm(`${name} (${number})로 전화를 거시겠습니까?`);
      if (confirmed) {
        window.location.href = `tel:${number}`;
      }
    } else {
      alert(`${number}로 전화하세요.`);
    }
  };

  return (
    <div className="min-h-screen bg-green-50">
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
          <h1 className="text-3xl font-bold text-green-600 mb-4">
            응급 연락망
          </h1>
          <p className="text-gray-600">
            응급상황 시 즉시 연락할 수 있는 전화번호 모음입니다.
            상황에 맞는 번호로 즉시 연락하세요.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => callNumber(action.number, action.title)}
              className={`${action.color} text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300`}
            >
              <Phone className="mb-2" size={32} />
              <h3 className="text-lg font-semibold mb-1">{action.title}</h3>
              <p className="text-2xl font-bold mb-2">{action.number}</p>
              <p className="text-sm opacity-90">{action.description}</p>
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {emergencyNumbers.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                {category.category}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {category.contacts.map((contact, contactIndex) => (
                  <div
                    key={contactIndex}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{contact.icon}</span>
                        <div>
                          <h4 className="font-semibold text-gray-800">{contact.name}</h4>
                          <p className="text-sm text-gray-600">{contact.description}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex items-center gap-1 text-gray-600">
                        <Clock size={16} />
                        <span className="text-sm">{contact.available}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => callNumber(contact.number, contact.name)}
                      className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200"
                    >
                      <Phone size={16} />
                      {contact.number}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mt-8">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="text-blue-600" size={24} />
            <h3 className="text-lg font-semibold text-blue-800">이용 안내</h3>
          </div>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span className="text-blue-800">
                <strong>생명 위험:</strong> 즉시 119나 112로 신고하세요.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span className="text-blue-800">
                <strong>정확한 정보:</strong> 상황, 위치, 연락처를 명확히 전달하세요.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span className="text-blue-800">
                <strong>침착함 유지:</strong> 당황하지 말고 차분하게 설명하세요.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span className="text-blue-800">
                <strong>24시간 운영:</strong> 모든 번호는 24시간 운영됩니다.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}