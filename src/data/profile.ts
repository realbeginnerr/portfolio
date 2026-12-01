// Profile content copied from the owner's LinkedIn profile on 2026-12-01 (English is a translation).
export interface ProfileEntry { title: string; detail: string; period?: string; notes?: string[] }
export interface ProfileJob { title: string; org: string; period: string; location?: string; groups: { heading?: string; items: string[] }[] }
export interface Profile {
  headings: Record<'intro' | 'career' | 'education' | 'certificates' | 'publications' | 'languages' | 'services' | 'skills', string>
  name: string
  intro: string
  career: ProfileJob[]
  education: ProfileEntry[]
  certificates: ProfileEntry[]
  publications: ProfileEntry[]
  languages: ProfileEntry[]
  services: string[]
  skills: string[]
}
export const profile: Record<'ko' | 'en', Profile> = {
  "ko": {
    "headings": {
      "intro": "소개",
      "career": "경력",
      "education": "학력",
      "certificates": "자격증·수료증",
      "publications": "논문",
      "languages": "언어",
      "services": "업무 서비스",
      "skills": "보유기술"
    },
    "name": "조정민",
    "intro": "전환율, 리텐션, 사용성 개선을 중심으로 9년 이상 실무를 쌓은 UX/UI 디자이너입니다. 데이터와 사용자 리서치를 바탕으로 문제를 정의하고, 가설을 세워 검증하는 과정을 통해 실질적인 성과로 이어지는 디자인을 만듭니다. 프리랜서로 다양한 산업군의 프로덕트를 다뤄왔으며, 현재는 UX/UI 원리를 쉽고 체계적으로 설명하는 교육자로서의 역할을 하고 있습니다.",
    "career": [
      {
        "title": "UXUI 디자인 강사",
        "org": "Needesignlab · 자영업/개인사업",
        "period": "2023년 3월 - 현재",
        "groups": [
          {
            "heading": "비전공자 대상, 취업 성과",
            "items": [
              "비전공자 중심 취업률 약 81% 달성: 업계 평균을 상회하는 결과.",
              "수강생 중도 포기율 6% 미만 유지: 업계 평균(10~20%) 대비 압도적으로 낮은 비율",
              "서울시 금천구 여성발전센터 웹/앱 디자인 과정 대표 강사: 기초 이론부터 포트폴리오 완성까지 전 과정 총괄",
              "서울시 청년취업사관학교 디자인 멘토",
              "GovTech 창업경진대회 UXUI 디자인 멘토",
              "오즈코딩 열정반 강사"
            ]
          },
          {
            "heading": "교육 차별점",
            "items": [
              "비즈니스 마인드 기반: 펜션 운영을 통해 얻은 '사업주의 시각'을 바탕으로, 회사의 목표와 사용자 경험 사이의 접점을 찾고, 양측의 이해관계를 반영해 이슈의 우선순위를 결정하는 전략적 디자인 방법 교육",
              "멘탈 케어: 비전공자의 조급함을 이해하고 작은 성공 경험을 의도적으로 설계하여, 실력이 궤도에 오르기 전 무너지지 않도록 끝까지 완주 유도"
            ]
          }
        ]
      },
      {
        "title": "Senior UX/UI Designer",
        "org": "가우스랩스 · 프리랜서",
        "period": "2021년 11월 - 2023년 2월",
        "location": "대한민국 서울",
        "groups": [
          {
            "heading": "가우스랩스 반도체 공정용 AI 데스크톱 APP 설계",
            "items": [
              "UX: 이해관계자 지도, IA, 와이어프레임, 프로토타이핑 등을 통해 주요 사용자와 그들이 느끼는 문제를 파악하고 해결방안 모색",
              "UI: 각 화면의 UI 디자인, 디자인 시스템 제작",
              "Tool : Figma, Miro",
              "프리랜서"
            ]
          }
        ]
      },
      {
        "title": "연구원",
        "org": "국민대학교 · 계약직",
        "period": "2021년 3월 - 2023년 2월",
        "location": "대한민국 서울",
        "groups": [
          {
            "items": [
              "TED (Graduate School of Techno-Design) | 인터랙션디자인랩"
            ]
          },
          {
            "heading": "바디프랜드 사운드 브랜딩 산학과제 프로젝트",
            "items": [
              "바디프랜드 실무진과 공동 작업으로 브랜드 아이덴티티 도출",
              "안마기기 타사와의 경쟁력 평가 조사 및 분석",
              "안마기기에 탑재될 음성명령 서비스 예상 사용자에 대한 정성적 조사. Think aloud 조사법 활용"
            ]
          },
          {
            "heading": "경도인지장애자를 위한 서비스 컨텐츠 디자인 프로젝트",
            "items": [
              "환경과 기술발달로 평균 수명이 늘어남에 따라 알츠하이머 환자들의 비율 또한 급격하게 증가하고 있음. 70세 이상의 한국인들 중 10명 중 1명 정도. mci는 '경도인지장애'라고 불리는 단계로 알츠하이머 전 단계에 해당함. 이 단계에서 두뇌의 관리를 어떻게 잘 관리 하느냐에 따라 증상을 유지하거나 심지어 호전시킬 수도 있다고 함.",
              "발표 논문: 경도인지장애 노인을 위한 서비스 컨텐츠 디자인 조사 연구 - UX 디자인 프로세스 중심으로"
            ]
          },
          {
            "heading": "마이데이터 활용 헬스앱 디자인 프로젝트",
            "items": [
              "현재 대부분의 국가에서는 개개인의 의료, 건강 데이터의 주권이 개인 본인에게 있지 않고 각 병원에 분산되어 있음. 나의 의료 데이터라고 하더라도 해당 데이터에 내 마음대로 접근할 수 없음. 이 의료, 건강 데이터에 대한 주권을 되찾자는 운동 중 하나가 블루버튼 캠페인임.",
              "현실적으로 통합, 관리 가능한 마이데이터를 활용하여 개개인의 건강 증진을 위한 모바일 앱 UXUI 디자인"
            ]
          },
          {
            "heading": "인터랙티브 아트 체험 경험 개선 프로젝트",
            "items": [
              "인터랙티브 아트란 관객이 작품에 직접 참여하거나 상호작용하며 경험을 완성하는 예술 형태임. 가만히 멀리서 바라만 보는 기존의 일방적 예술이 아닌 작품을 만지거나 작품 속에 들어가는 등 체험자의 경험 또한 예술의 한 부분으로 완성되는 것.",
              "그 중, 장애를 가진 사람들 또한 이러한 인터랙티브 아트를 큰 문제 없이 체험할 수 있도록 연구, 해결방안 도출한 프로젝트. 인터랙티브 아트 제작 시, 장애인을 고려한 체크리스트 가이드라인을 제작함."
            ]
          }
        ]
      },
      {
        "title": "UX/UI Designer",
        "org": "사피오스 · 프리랜서",
        "period": "2021년 9월 - 2021년 10월",
        "location": "대한민국 서울",
        "groups": [
          {
            "items": [
              "전자책 출판 반응형 웹 플랫폼을 UX UI 디자인.",
              "UX: IA, 와이어프레임, 프로토타이핑",
              "UI: 각 화면의 UI 디자인, 디자인 시스템 제작",
              "Tool : Figma, Miro",
              "프리랜서 계약"
            ]
          }
        ]
      },
      {
        "title": "App UI Designer",
        "org": "안무공장 · 정규직",
        "period": "2020년 4월 - 2020년 12월",
        "location": "대한민국 서울",
        "groups": [
          {
            "items": [
              "숏 폼 비디오 앱 UI 디자인",
              "UI: mock-ups, wireframes, prototyping, Design system",
              "사용 툴: Figma, 재플린"
            ]
          }
        ]
      },
      {
        "title": "웹, 앱 UI 디자이너",
        "org": "TIMEHUB",
        "period": "2018년 6월 - 2019년 6월",
        "location": "대한민국 서울",
        "groups": [
          {
            "heading": "내부 프로젝트",
            "items": [
              "TIMEINOUT : 비콘, wi-fi, GPS를 활용한 출퇴근 체크 및 업무시간 관리 앱 디자인, 관련 홍보 매체 디자인, 랜딩페이지 디자인",
              "BEPLAN : 협업 관리 앱",
              "VOICENOTE : 회의 녹취록 텍스트 변환 앱",
              "BUILDUP : 구인구직 앱"
            ]
          },
          {
            "heading": "외부 프로젝트",
            "items": [
              "롯데 컴플라이언스 : 법률 관련 정보 안내 사내 웹사이트 디자인",
              "롯데 GRS : 사내 공지, 지점별 매출 정보 등을 확인할 수 있는 사내 웹사이트 디자인",
              "머니케이스 : 캐시 슬라이드와 유사한 광고 제휴 서비스 앱 디자인"
            ]
          },
          {
            "heading": "사용 소프트웨어",
            "items": [
              "포토샵, 일러스트레이터, XD"
            ]
          }
        ]
      },
      {
        "title": "UI 디자이너 (프리랜서)",
        "org": "프리랜서",
        "period": "2015년 11월 - 2018년 5월",
        "location": "서울 인천 지역",
        "groups": [
          {
            "items": [
              "푸르지오 IOT 앱",
              "롯데리아 브로셔 디자인",
              "그 외 다수"
            ]
          }
        ]
      },
      {
        "title": "주니어 웹, 앱 UI 디자이너",
        "org": "NANOJO · 정규직",
        "period": "2013년 1월 - 2013년 8월",
        "location": "대한민국 서울",
        "groups": [
          {
            "items": [
              "크라우드 펀딩 기프트 앱 UI 디자인 작업이 주요 업무.",
              "앱 기획에도 참여.",
              "온라인 마케팅용 디자인 (블로그, 페이스북 페이지, SNS용 컨텐츠 제작 등)",
              "사용 툴: 포토샵, 일러스트레이터"
            ]
          }
        ]
      },
      {
        "title": "Web UI Designer",
        "org": "유니온엠씨 · 정규직",
        "period": "2011년 4월 - 2012년 10월",
        "location": "대한민국 서울",
        "groups": [
          {
            "items": [
              "모바일 메시지 전송 웹사이트 및 네이티브 앱 디자인.",
              "UI: 페이지 UI 디자인",
              "사용 툴: 포토샵, 일러스트레이터"
            ]
          }
        ]
      },
      {
        "title": "자체 솔루션 UI 디자이너",
        "org": "프리엠",
        "period": "2010년 6월 - 2011년 6월",
        "location": "대한민국 서울 · 대면근무",
        "groups": [
          {
            "heading": "자체 솔루션 커스터마이징 UI 디자인",
            "items": [
              "고객사: 포스코, 삼성, 한라공조 (한온시스템) 등",
              "국내 또는 해외 지사별 HR management system",
              "사용툴: 포토샵, 일러스트레이터, MS Blend"
            ]
          }
        ]
      }
    ],
    "education": [
      {
        "title": "국민대학교",
        "detail": "석사과정수료, 스마트 디자인",
        "period": "2021년 - 2023년"
      },
      {
        "title": "경원전문대",
        "detail": "전문학위, 시각디자인 Graphic design",
        "period": "2005년 3월 - 2007년 2월",
        "notes": [
          "학점: 3.9",
          "경원전문대, 학점은행제로 학사학위 취득"
        ]
      }
    ],
    "certificates": [
      {
        "title": "Google / Foundations of User Experience UX Design",
        "detail": "Google",
        "period": "2021년 12월"
      },
      {
        "title": "user research methods and best practices course certificate",
        "detail": "IxDF - Interaction Design Foundation",
        "period": "2020년 1월"
      },
      {
        "title": "Design Thinking",
        "detail": "IxDF - Interaction Design Foundation",
        "period": "2019년 12월"
      }
    ],
    "publications": [
      {
        "title": "경도인지장애 노인을 위한 서비스 컨텐츠 디자인 조사 연구 - UX 디자인 프로세스 중심으로",
        "detail": "한국디자인학회",
        "period": "2022년 5월"
      }
    ],
    "languages": [
      {
        "title": "한국어",
        "detail": "원어민 수준"
      },
      {
        "title": "영어",
        "detail": "중급(업무상 의사소통 가능)"
      }
    ],
    "services": [
      "인터랙션 디자인",
      "사용자 경험 디자인(UED)",
      "제품 디자인",
      "시각 디자인",
      "UX 리서치",
      "그래픽 디자인",
      "웹디자인"
    ],
    "skills": [
      "figma",
      "figjam",
      "framer",
      "UX",
      "UX 리서치",
      "사용자 경험 디자인(UED)",
      "UI 디자인",
      "인터랙션 디자인",
      "HCI(인간과 컴퓨터 상호작용)",
      "design sprints",
      "디자인",
      "웹디자인",
      "모바일 디자인",
      "시각 디자인",
      "Visual Design",
      "Responsive Web Design",
      "Mobile Web Design",
      "웹 애플리케이션 디자인",
      "웹 애플리케이션",
      "모바일앱",
      "모바일웹",
      "웹앱",
      "어플리케이션",
      "와이어프레임",
      "와이어프레임 작업",
      "목업",
      "프로토타입",
      "포토샵",
      "photoshop",
      "일러스트레이터",
      "일러스레이션",
      "XD",
      "expression blend",
      "HTML",
      "HTML5",
      "CSS",
      "Written Communication",
      "한국어",
      "영어"
    ]
  },
  "en": {
    "headings": {
      "intro": "About me",
      "career": "Experience",
      "education": "Education",
      "certificates": "Certificates",
      "publications": "Publication",
      "languages": "Languages",
      "services": "Services",
      "skills": "Skills"
    },
    "name": "Jungmin Jo",
    "intro": "I am a UX/UI designer with more than nine years of practice focused on conversion, retention, and usability. I define problems from data and user research, then form and test hypotheses to create designs that lead to real results. As a freelancer I have worked on products across many industries, and I now teach UX/UI principles in a clear and structured way.",
    "career": [
      {
        "title": "UX/UI Design Instructor",
        "org": "Needesignlab · Self-employed",
        "period": "Mar 2023 - Present",
        "groups": [
          {
            "heading": "Employment results for non-majors",
            "items": [
              "About 81% employment rate among mostly non-major students, above the industry average.",
              "Dropout rate kept under 6%, far below the industry average of 10-20%.",
              "Lead instructor of the web and app design course at the Geumcheon Women's Development Center, Seoul: from basic theory to finished portfolios.",
              "Design mentor at the Seoul Youth Employment Academy (SeSAC)",
              "UX/UI design mentor for the GovTech startup competition",
              "Instructor of the OZ Coding intensive class"
            ]
          },
          {
            "heading": "What sets the teaching apart",
            "items": [
              "Business mindset: drawing on a business owner's view gained from running a guesthouse, I teach strategic design that connects company goals with user experience and prioritizes issues by both sides' interests.",
              "Mental care: I understand the impatience of non-majors and design small wins on purpose so they finish the course before giving up."
            ]
          }
        ]
      },
      {
        "title": "Senior UX/UI Designer",
        "org": "Gauss Labs · Freelance",
        "period": "Nov 2021 - Feb 2023",
        "location": "Seoul, South Korea",
        "groups": [
          {
            "heading": "AI desktop app for Gauss Labs semiconductor processes",
            "items": [
              "UX: identified key users and their problems and explored solutions through stakeholder maps, IA, wireframes, and prototyping",
              "UI: designed each screen and built the design system",
              "Tools: Figma, Miro",
              "Freelance"
            ]
          }
        ]
      },
      {
        "title": "Researcher",
        "org": "Kookmin University · Contract",
        "period": "Mar 2021 - Feb 2023",
        "location": "Seoul, South Korea",
        "groups": [
          {
            "items": [
              "TED (Graduate School of Techno-Design) | Interaction Design Lab"
            ]
          },
          {
            "heading": "Bodyfriend sound branding industry-academic project",
            "items": [
              "Defined the brand identity together with Bodyfriend staff",
              "Researched and analyzed competitiveness against other massage chair brands",
              "Qualitative research with expected users of a voice command service for massage chairs, using the think-aloud method"
            ]
          },
          {
            "heading": "Service content design for people with mild cognitive impairment",
            "items": [
              "As average life expectancy rises, the share of Alzheimer's patients is growing quickly, about one in ten Koreans over 70. Mild cognitive impairment (MCI) is the stage before Alzheimer's, where good brain care can maintain or even improve symptoms.",
              "Paper: A study on service content design for older adults with mild cognitive impairment, focused on the UX design process"
            ]
          },
          {
            "heading": "Health app design using MyData",
            "items": [
              "In most countries, personal medical and health data is controlled not by the individual but scattered across hospitals, so people cannot freely access their own data. The Blue Button campaign is one movement to reclaim that control.",
              "Designed the UX/UI of a mobile app that uses realistically integrable MyData to improve personal health."
            ]
          },
          {
            "heading": "Improving the interactive art experience",
            "items": [
              "Interactive art is completed through the audience's participation and interaction, so the visitor's experience becomes part of the work.",
              "Researched solutions so that people with disabilities can enjoy interactive art without major barriers, and produced an accessibility checklist for creating it."
            ]
          }
        ]
      },
      {
        "title": "UX/UI Designer",
        "org": "Sapios · Freelance",
        "period": "Sep 2021 - Oct 2021",
        "location": "Seoul, South Korea",
        "groups": [
          {
            "items": [
              "UX/UI design of a responsive web platform for e-book publishing",
              "UX: IA, wireframes, prototyping",
              "UI: designed each screen and built the design system",
              "Tools: Figma, Miro",
              "Freelance contract"
            ]
          }
        ]
      },
      {
        "title": "App UI Designer",
        "org": "Anmu Gongjang · Full-time",
        "period": "Apr 2020 - Dec 2020",
        "location": "Seoul, South Korea",
        "groups": [
          {
            "items": [
              "UI design of a short-form video app",
              "UI: mock-ups, wireframes, prototyping, design system",
              "Tools: Figma, Zeplin"
            ]
          }
        ]
      },
      {
        "title": "Web & App UI Designer",
        "org": "TIMEHUB",
        "period": "Jun 2018 - Jun 2019",
        "location": "Seoul, South Korea",
        "groups": [
          {
            "heading": "Internal projects",
            "items": [
              "TIMEINOUT: app for attendance and working hours using beacons, Wi-Fi, and GPS, plus promotional materials and landing page",
              "BEPLAN: collaboration management app",
              "VOICENOTE: app that turns meeting recordings into text",
              "BUILDUP: job search app"
            ]
          },
          {
            "heading": "Client projects",
            "items": [
              "Lotte Compliance: internal website for legal information",
              "Lotte GRS: internal website for notices and branch sales",
              "Moneycase: ad reward app similar to Cash Slide"
            ]
          },
          {
            "heading": "Software",
            "items": [
              "Photoshop, Illustrator, XD"
            ]
          }
        ]
      },
      {
        "title": "UI Designer (Freelance)",
        "org": "Freelance",
        "period": "Nov 2015 - May 2018",
        "location": "Seoul and Incheon area",
        "groups": [
          {
            "items": [
              "Prugio IoT app",
              "Lotteria brochure design",
              "and many more"
            ]
          }
        ]
      },
      {
        "title": "Junior Web & App UI Designer",
        "org": "NANOJO · Full-time",
        "period": "Jan 2013 - Aug 2013",
        "location": "Seoul, South Korea",
        "groups": [
          {
            "items": [
              "Main work: UI design of a crowdfunding gift app",
              "Also took part in app planning",
              "Online marketing design (blog, Facebook page, social content)",
              "Tools: Photoshop, Illustrator"
            ]
          }
        ]
      },
      {
        "title": "Web UI Designer",
        "org": "Union MC · Full-time",
        "period": "Apr 2011 - Oct 2012",
        "location": "Seoul, South Korea",
        "groups": [
          {
            "items": [
              "Website and native app design for a mobile messaging service",
              "UI: page UI design",
              "Tools: Photoshop, Illustrator"
            ]
          }
        ]
      },
      {
        "title": "In-house Solution UI Designer",
        "org": "Freeem",
        "period": "Jun 2010 - Jun 2011",
        "location": "Seoul, South Korea · On-site",
        "groups": [
          {
            "heading": "UI customization of the in-house solution",
            "items": [
              "Clients: POSCO, Samsung, Halla Climate Control (Hanon Systems), and others",
              "HR management systems for domestic and overseas branches",
              "Tools: Photoshop, Illustrator, MS Blend"
            ]
          }
        ]
      }
    ],
    "education": [
      {
        "title": "Kookmin University",
        "detail": "Completed master's coursework, Smart Design",
        "period": "2021 - 2023"
      },
      {
        "title": "Kyungwon College",
        "detail": "Associate degree, Graphic Design",
        "period": "Mar 2005 - Feb 2007",
        "notes": [
          "GPA: 3.9",
          "Bachelor's degree earned through the Academic Credit Bank System"
        ]
      }
    ],
    "certificates": [
      {
        "title": "Google / Foundations of User Experience UX Design",
        "detail": "Google",
        "period": "Dec 2021"
      },
      {
        "title": "User research methods and best practices course certificate",
        "detail": "IxDF - Interaction Design Foundation",
        "period": "Jan 2020"
      },
      {
        "title": "Design Thinking",
        "detail": "IxDF - Interaction Design Foundation",
        "period": "Dec 2019"
      }
    ],
    "publications": [
      {
        "title": "A study on service content design for older adults with mild cognitive impairment, focused on the UX design process",
        "detail": "Korea Society of Design Science",
        "period": "May 2022"
      }
    ],
    "languages": [
      {
        "title": "Korean",
        "detail": "Native"
      },
      {
        "title": "English",
        "detail": "Intermediate (professional working use)"
      }
    ],
    "services": [
      "Interaction design",
      "User experience design (UED)",
      "Product design",
      "Visual design",
      "UX research",
      "Graphic design",
      "Web design"
    ],
    "skills": [
      "Figma",
      "FigJam",
      "Framer",
      "UX",
      "UX research",
      "User experience design (UED)",
      "UI design",
      "Interaction design",
      "HCI",
      "Design sprints",
      "Design",
      "Web design",
      "Mobile design",
      "Visual design",
      "Responsive web design",
      "Mobile web design",
      "Web application design",
      "Web applications",
      "Mobile apps",
      "Mobile web",
      "Web apps",
      "Applications",
      "Wireframes",
      "Wireframing",
      "Mock-ups",
      "Prototyping",
      "Photoshop",
      "Illustrator",
      "Illustration",
      "XD",
      "Expression Blend",
      "HTML",
      "HTML5",
      "CSS",
      "Written communication",
      "Korean",
      "English"
    ]
  }
}
