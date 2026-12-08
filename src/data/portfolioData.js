export const PROFILE = {
  name: 'Yiğit Can Aktürk',
  location: 'Antalya / Isparta',
  email: 'ygtcann981@gmail.com',
  githubUrl: 'https://github.com/YigitEXP',
  githubLabel: 'github.com/YigitEXP',
  linkedinUrl: 'https://www.linkedin.com/in/yi%C4%9Fit-can-akt%C3%BCrk',
  linkedinLabel: 'linkedin.com/in/yiğit-can-aktürk',
  headline:
    'Teoride iyi görünüp yalnızca ideal koşullarda test edilen sistemler değil; donanım limitleri ve gerçek yükler altında çalışan sistemler tasarlıyorum ve hedefimi ilerletiyorum.',
  subheadline:
    'Edge AI, HW-SW Co-Design ve DevSecOps odaklı CENG 3. sınıf öğrencisiyim. Günlerimi ağır antrenman ve yoğun gelecek çalışmalarımla ilerletiyorum.',
  footerNote:
    'Arayüz tasarımı uzmanlık alanım değil; vaktimi asıl odağım olan Edge AI ve sistem mimarilerine saklamak için bu vitrin, yapay zeka ajanlarını kısıtlı UX kurallarıyla yönlendirerek inşa edildi.',
};

export const PROOF_CARDS = [
  {
    id: 'gpa',
    metric: '3.85 / 4.00 GPA',
    label: "TOGÜ'den SDÜ'ye disiplinli yatay geçiş",
    highlight: true,
  },
  {
    id: 'load-test',
    metric: '500 VU Yük Testi',
    label: 'Canlı ticari sistemlerde gerçek stres testi',
    highlight: true,
  },
  {
    id: 'platforms',
    metric: '2 Canlı Platform',
    label: 'Sıfırdan yayına alınan CircuitVR ve Valvitor',
    highlight: false,
  },
  {
    id: 'field',
    metric: 'Bağımsız Üretim',
    label: 'Gerçek yol telemetrisi ve ticari yazılım teslimleri',
    highlight: false,
  },
];

export const SIMULATOR_MODES = [
  {
    id: 'cloud-fp32',
    index: 0,
    label: 'Standart Bulut Modeli 32-bit',
    shortLabel: '32-bit Bulut',
    latency: '145 ms',
    latencyValue: 145,
    memory: '%100',
    memoryValue: 100,
    accuracy: '%96.4',
    accuracyValue: 96.4,
    statusLabel: 'Yüksek Gecikme',
    statusType: 'neutral',
    explanation:
      'Kamera veya sensörden gelen her veri, yorumlanmak için internet üzerinden uzak veri merkezlerine gidip gelir. Bağlantı yavaşladığında araç fren sistemi veya gömülü cihaz yanıtı bekler ve yüksek elektrik tüketen pahalı sunuculara bağımlı kalır.',
  },
  {
    id: 'hybrid-fp16',
    index: 1,
    label: 'Dengeli Hibrit 16-bit',
    shortLabel: '16-bit Hibrit',
    latency: '42 ms',
    latencyValue: 42,
    memory: '%52',
    memoryValue: 52,
    accuracy: '%96.1',
    accuracyValue: 96.1,
    statusLabel: 'Orta Yük',
    statusType: 'accent',
    explanation:
      'Model ağırlıkları yarı hassasiyete düşürülerek bellek yükü neredeyse yarıya indirilir ve yerel ağdaki güçlü işlemcilerde çalıştırılabilir. Günlük kullanımda tepki süresi belirgin biçimde kısalır ancak taşınabilir küçük çiplerde batarya ve alan sınırlarına takılmaya devam eder.',
  },
  {
    id: 'edge-int8',
    index: 2,
    label: 'Edge Donanım Optimizasyonu 8-bit Fixed-Point',
    shortLabel: '8-bit Fixed-Point',
    latency: '8 ms',
    latencyValue: 8,
    memory: '%24',
    memoryValue: 24,
    accuracy: '%95.6',
    accuracyValue: 95.6,
    statusLabel: 'Gerçek Zamanlı',
    statusType: 'emerald',
    explanation:
      'Yapay zeka modeli küçük tam sayı aritmetiğine indirgenerek internet bağlantısına ve dev sunuculara ihtiyaç duymadan doğrudan cihazın kendi çipi üzerinde çalışır. Araç içi sensörler, otonom dronlar veya tıbbi cihazlar milisaniyeler içinde karar verir ve tek şarjla saatlerce görev yapabilir.',
  },
  {
    id: 'custom-rtl-4bit',
    index: 3,
    label: 'Custom RTL Silicon (4-bit)',
    shortLabel: '4-bit Custom RTL',
    latency: '2 ms',
    latencyValue: 2,
    memory: '%11',
    memoryValue: 11,
    accuracy: '%94.8',
    accuracyValue: 94.8,
    statusLabel: 'Overclock RTL',
    statusType: 'amber',
    overclockOnly: true,
    explanation:
      'Ağırlıklar 4-bit özel donanım yazmaçlarına sıkıştırılır ve hesaplama doğrudan kapı seviyesindeki paralel devrelerde tamamlanır. Bellek ihtiyacı tabana inerken milisaniye altı donanım tepkisiyle özel silikon limitleri zorlanır.',
  },
];

export const PROJECTS = [
  {
    id: 'circuitvr',
    title: 'CircuitVR — Edge AI & Hardware-Software Co-Design Studio',
    year: '2026',
    liveUrl: 'https://circuit-vr.vercel.app',
    liveLabel: 'circuit-vr.vercel.app',
    summary:
      'PyTorch tabanlı 1D-CNN algoritmalarını fixed-point donanım modüllerine dönüştürüp sentez darboğazlarını çözdüğüm ortak tasarım platformunu kurdum.',
    metrics: ['1D-CNN -> Fixed-Point', 'Gate-Level Sentez', 'ARM64 Docker'],
    tags: ['PyTorch', 'Yosys', 'Verilator', 'FastAPI', 'Docker', 'Trivy'],
    architectureDetails: [
      'Yosys ve Verilator ile gate-level sentez şematiği, F_max darboğazları ve LUT kaynak tüketimi analizi.',
      'ARM64 uyumlu Docker konteyner yapısı, Trivy imaj güvenlik taraması ve istek sınırlamalı FastAPI mimarisi.',
    ],
  },
  {
    id: 'valvitor',
    title: 'Valvitor — Araç Telemetri ve Sürüş Analizi Platformu',
    year: '2026',
    liveUrl: 'https://valvitor.web.app',
    liveLabel: 'valvitor.web.app',
    summary:
      'BLE ELM327 adaptörleri üzerinden araç CAN-BUS ve ECU verilerini okuyan; ivmeölçer sensör verileriyle hız renklendirmeli rota haritalaması yapan mobil telemetri uygulaması. Kendi aracımın gerçek yol ve arıza teşhis ihtiyaçlarından doğdu.',
    metrics: ['CAN-BUS / ECU', 'İvmeölçer / Sensör', 'Çevrimdışı Senkronizasyon'],
    tags: ['OBD-II / ELM327', 'CAN-BUS', 'Sensör', 'Mobil Telemetri'],
    architectureDetails: [
      'Çevrimdışı sürüş koşulları için arka plan veri eşzamanlama servisleri ve yerel önbellekleme.',
      'Sesli sürüş asistanı ve gerçek yol testleriyle doğrulanmış düşük gecikmeli telemetri veri akışı.',
    ],
  },
  {
    id: 'devsecops-auth',
    title: 'Konteynerize DevSecOps ve Kimlik Doğrulama Altyapısı',
    year: '2025',
    liveUrl: null,
    liveLabel: null,
    summary:
      'Yüksek trafik altında asenkron oturum yönetimi ve hız sınırlaması uygulayan güvenlik odaklı arka uç mimarisini kurdum ve otomatik güvenlik taramalarıyla doğruladım.',
    metrics: ['Asenkron Oturum', 'Rate Limiting', 'Otomatik Güvenlik Taraması'],
    tags: ['FastAPI', 'MongoDB', 'Redis', 'Nginx', 'Trivy', 'OWASP ZAP', 'Bash'],
    architectureDetails: [
      'FastAPI, MongoDB ve Redis entegrasyonu ile düşük gecikmeli oturum doğrulama ve hız sınırlaması.',
      'Nginx güvenlik yapılandırmalarıyla XSS açıklarının kapatılması ve Bash otomasyonlu dağıtım hattına Trivy ile OWASP ZAP taramalarının eklenmesi.',
    ],
  },
];

export const TIMELINE = [
  {
    id: 'sistem-akademi',
    period: 'Ekim 2026',
    yearTag: '2026',
    role: 'Sistem ve Güvenlik Mühendisi',
    org: 'Sistem Akademi, Denizli',
    description:
      'Ticari web platformunun Linux VPS kurulumunu, Nginx reverse proxy ve CSP sıkılaştırmasını yaptım; OWASP ZAP ile Trivy taramalarını çalıştırıp Grafana k6 ile 500 VU yük testleri altında darboğazları çözdüm.',
    highlights: ['Linux VPS', 'Nginx & CSP', 'Grafana k6 500 VU'],
  },
  {
    id: 'sdu',
    period: 'Eylül 2025 – Devam Ediyor',
    yearTag: '2025–2026',
    role: 'Bilgisayar Mühendisliği 3. Sınıf',
    org: 'Süleyman Demirel Üniversitesi, Isparta',
    description:
      'Algoritmalar, veri yapıları, işletim sistemleri ve bilgisayar mimarisi gibi temel mühendislik disiplinleri üzerine lisans eğitimi. HW-SW Co-Design, Edge AI ve DevSecOps uzmanlıklarını okul müfredatından bağımsız olarak kendi araştırmalarım ve projelerimle geliştirdim.',
    highlights: ['Bilgisayar Mühendisliği', '3. Sınıf'],
  },
  {
    id: 'caget',
    period: '2025',
    yearTag: '2025',
    role: 'Kurucu Ortak',
    org: 'ÇAGET Öğrenci Topluluğu',
    description:
      'Kuruluş sürecinde yer alıp yapılanmayı başlattığım, sonrasında topluluk içi ilgi ve ivmenin azalmasıyla birlikte odağımı doğrudan teknik ürün geliştirmeye kaydırarak geride bıraktığım topluluk çalışması.',
    highlights: ['Kuruluş Süreci', 'Organizasyon'],
  },
  {
    id: 'dr16',
    period: 'Kasım 2024 – Mayıs 2025',
    yearTag: '2024–2025',
    role: 'Full Stack Geliştirici',
    org: 'Dr.16 Teknofest Takımı',
    description:
      'İHA ve İKA sistemleri için Yer Kontrol İstasyonu telemetri arayüzlerini geliştirdim ve testlerden gelen sensör verilerini Python betikleriyle uçuş tutarlılığı testlerinden geçirdim.',
    highlights: ['İHA / İKA', 'Yer Kontrol İstasyonu', 'Python Veri Testleri'],
  },
  {
    id: 'togu',
    period: '2024 – 2025',
    yearTag: '2024',
    role: 'Bilgisayar Mühendisliği',
    org: 'Tokat Gaziosmanpaşa Üniversitesi',
    description:
      'Bilgisayar Mühendisliği temel lisans eğitimi — 3.85 / 4.00 GPA ile yüksek disiplinli akademik performans ve yatay geçiş.',
    highlights: ['3.85 / 4.00 GPA', 'Yatay Geçiş'],
  },
];

export const GOALS = [
  {
    id: 'short-mid',
    title: 'İlk Adım: Büyük Ölçekli Edge AI',
    body: 'Kariyerimin ilk aşamasında büyük bir teknoloji şirketinin bünyesinde yer alarak Edge AI ve donanım hızlandırmalı yapay zeka sistemlerinin doğrudan geliştirme sürecinde çalışmak istiyorum. Amacım sıradan bir görev adamı olmak değil, üretim ölçeğindeki en zor donanım-yazılım darboğazlarını çözmek.',
  },
  {
    id: 'long-term',
    title: 'Uzun Vade: Kendi İşim ve Sorumluluk Bilinci',
    body: 'Kendi aracının mekanik ve elektronik sorunlarından günlük hayatın tüm yüküne kadar her sorumluluğu tek başına üstlenen biri olarak, ömür boyu başkasının çatısı altında sabit bir maaş düzeninde kalmak bana göre değil. Şimdiden dışarıya ticari yazılım projeleri geliştirerek kendi kazancımı ve finansal bağımsızlığımı inşa etmeye başladım. Kendi ürünlerimi çıkarmak için ağır spor ve okul temposunun üstüne gece uyumadan sabahlamaya hazırım; bahane değil, çalışan sistem üretiyorum.',
  },
];

export const ENGINEERING_FOCUS = {
  title: 'Katmanlar Arası Tecrübe, Tek Odak: Embedded Edge AI',
  body: "Asıl uzmanlık alanım olan Embedded Edge AI'a karar vermeden önce Veri Madenciliği, Backend, Frontend, FPGA RTL ve Siber Güvenlik katmanlarında bizzat kod yazdım ve mimari kurdum. Bu süreç beni her şeyden biraz bilip ortaya çalışan ürün koyamayan yüzeysel bir AI kullanıcısı yapmadı; aksine bir modelin çip üzerindeki bellek sınırından ağ güvenliğine kadar tüm yaşam döngüsünü görebilmemi sağladı. Bugün farklı katmanların dilini bilen ama enerjisini donanım odaklı yapay zeka sistemlerine odaklayan bir mühendis olarak üretiyorum.",
};

export const SKILL_GROUPS = [
  {
    id: 'edge-ai',
    category: 'Edge AI ve Sinyal İşleme',
    items: ['PyTorch', '1D-CNN', 'Fixed-Point Quantization', 'İvmeölçer / Sensör', 'CAN-BUS Telemetri', 'Python'],
  },
  {
    id: 'hardware',
    category: 'Donanım ve Co-Design',
    items: ['Yosys', 'Verilator', 'Gate-Level Sentez', 'LUT & F_max Analizi', 'ARM64', 'BLE ELM327'],
  },
  {
    id: 'devsecops',
    category: 'Altyapı ve DevSecOps',
    items: ['Linux VPS', 'Docker', 'Nginx Reverse Proxy', 'CSP & XSS Sıkılaştırma', 'Trivy', 'OWASP ZAP', 'Grafana k6', 'Bash'],
  },
  {
    id: 'software',
    category: 'Yazılım ve Veritabanı',
    items: ['FastAPI', 'React', 'Tailwind CSS', 'MongoDB', 'Redis', 'REST API', 'Git'],
  },
];

export const NAV_ITEMS = [
  { id: 'simulator', label: 'Simülatör', shortcut: 'S' },
  { id: 'projects', label: 'Projeler', shortcut: 'P' },
  { id: 'experience', label: 'Deneyim', shortcut: 'D' },
  { id: 'goals', label: 'Hedefler', shortcut: 'H' },
  { id: 'skills-contact', label: 'İletişim', shortcut: 'İ' },
];
