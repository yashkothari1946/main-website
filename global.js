/* ═══════════════════════════════════════════════════════
   VYBTEK GLOBAL ENGINE — i18n (7 Languages + RTL),
   Dual Theme (Light/Dark), Currency & Live Studio Clocks
   ═══════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const STORAGE = {
    theme: "vybtek-theme",
    lang: "vybtek-lang",
    currency: "vybtek-currency",
  };

  const LANGUAGES = [
    { code: "en", label: "English", native: "English", dir: "ltr", locale: "en-US", font: null },
    { code: "hi", label: "Hindi", native: "हिन्दी", dir: "ltr", locale: "hi-IN", font: "Noto+Sans+Devanagari:wght@400;600;700;800" },
    { code: "es", label: "Spanish", native: "Español", dir: "ltr", locale: "es-ES", font: null },
    { code: "fr", label: "French", native: "Français", dir: "ltr", locale: "fr-FR", font: null },
    { code: "de", label: "German", native: "Deutsch", dir: "ltr", locale: "de-DE", font: null },
    { code: "ar", label: "Arabic", native: "العربية", dir: "rtl", locale: "ar-AE", font: "Cairo:wght@500;600;700;800" },
    { code: "ja", label: "Japanese", native: "日本語", dir: "ltr", locale: "ja-JP", font: "Noto+Sans+JP:wght@400;600;700;800" },
  ];

  // Rates anchored to 1 USD for real-time ROI & budget tier conversions
  const CURRENCIES = {
    USD: { code: "USD", symbol: "$", rate: 1, label: "USD ($)", region: "Global / Americas", locale: "en-US" },
    INR: { code: "INR", symbol: "₹", rate: 84, label: "INR (₹)", region: "India HQ", locale: "en-IN" },
    EUR: { code: "EUR", symbol: "€", rate: 0.92, label: "EUR (€)", region: "Europe", locale: "de-DE" },
    GBP: { code: "GBP", symbol: "£", rate: 0.79, label: "GBP (£)", region: "United Kingdom", locale: "en-GB" },
    AED: { code: "AED", symbol: "د.إ", rate: 3.67, label: "AED", region: "UAE / MENA", locale: "en-AE" },
  };

  const HUBS = [
    { id: "ist", city: "Udaipur HQ", zone: "Asia/Kolkata", tag: "IST" },
    { id: "est", city: "New York", zone: "America/New_York", tag: "ET" },
    { id: "gmt", city: "London", zone: "Europe/London", tag: "UK" },
    { id: "gst", city: "Dubai", zone: "Asia/Dubai", tag: "GST" },
  ];

  // [en, hi, es, fr, de, ar, ja]
  const LANG_INDEX = { en: 0, hi: 1, es: 2, fr: 3, de: 4, ar: 5, ja: 6 };
  const DICT_ENTRIES = [
    // Navigation & Header
    ["What We Do", "हमारी सेवाएँ", "Qué Hacemos", "Nos Services", "Leistungen", "خدماتنا", "事業内容"],
    ["Industries", "उद्योग", "Industrias", "Industries", "Branchen", "القطاعات", "対応業界"],
    ["Agency", "एजेंसी", "Agencia", "Agence", "Agentur", "الوكالة", "エージェンシー"],
    ["Insights", "इनसाइट्स", "Insights", "Analyses", "Einblicke", "رؤى وأفكار", "インサイト"],
    ["Contact Us", "संपर्क करें", "Contacto", "Contact", "Kontakt", "تواصل معنا", "お問い合わせ"],
    ["Book Free Call", "मुफ़्त कॉल बुक करें", "Reservar Llamada", "Appel Gratuit", "Gratis-Gespräch", "احجز مكالمة مجانية", "無料相談を予約"],
    ["All Services Hub", "सभी सेवाएँ हब", "Todos los Servicios", "Tous nos Services", "Alle Leistungen", "مركز جميع الخدمات", "すべてのサービス"],
    ["Branding & Creative Studio", "ब्रांडिंग और क्रिएटिव स्टूडियो", "Estudio de Branding y Diseño", "Studio Image & Création", "Branding & Kreativstudio", "استوديو الهوية والإبداع", "ブランディング＆クリエイティブ"],
    ["Digital Marketing & GEO", "डिजिटल मार्केटिंग और GEO", "Marketing Digital y GEO", "Marketing Digital & GEO", "Digital Marketing & GEO", "التسويق الرقمي وGEO", "デジタルマーケティング & GEO"],
    ["AI Agents & Automation", "AI एजेंट और ऑटोमेशन", "Agentes de IA y Automatización", "Agents IA & Automatisation", "KI-Agenten & Automatisierung", "وكلاء الذكاء الاصطناعي والأتمتة", "AIエージェント＆自動化"],
    ["Website Engineering", "वेबसाइट इंजीनियरिंग", "Ingeniería Web", "Ingénierie Web", "Web-Entwicklung", "هندسة المواقع", "Webエンジニアリング"],
    ["Website Development", "वेबसाइट डेवलपमेंट", "Desarrollo Web", "Développement Web", "Webentwicklung", "تطوير المواقع", "ウェブサイト開発"],
    ["Mobile Apps", "मोबाइल ऐप्स", "Apps Móviles", "Apps Mobiles", "Mobile Apps", "تطبيقات الجوال", "モバイルアプリ"],
    ["App Development", "ऐप डेवलपमेंट", "Desarrollo de Apps", "Développement d'Apps", "App-Entwicklung", "تطوير التطبيقات", "アプリ開発"],
    ["Custom ERP & Software", "कस्टम ERP और सॉफ्टवेयर", "ERP y Software a Medida", "ERP & Logiciels Sur Mesure", "Individuelle ERP & Software", "أنظمة ERP وبرمجيات مخصصة", "カスタムERP＆ソフトウェア"],
    ["Vybtek Products", "Vybtek उत्पाद", "Productos Vybtek", "Produits Vybtek", "Vybtek Produkte", "منتجات Vybtek", "Vybtek 製品"],
    ["About Us", "हमारे बारे में", "Sobre Nosotros", "À Propos", "Über Uns", "من نحن", "会社概要"],
    ["Case Work", "केस स्टडीज़", "Casos de Éxito", "Études de Cas", "Fallstudien", "دراسات الحالة", "導入事例"],
    ["Case Studies", "केस स्टडीज़", "Casos de Éxito", "Études de Cas", "Fallstudien", "دراسات الحالة", "導入事例"],
    ["Careers", "करियर", "Carreras", "Carrières", "Karriere", "الوظائف", "採用情報"],
    ["Insights Journal", "इनसाइट्स जर्नल", "Revista de Insights", "Journal Insights", "Insights-Journal", "مجلة الرؤى", "インサイト・ジャーナル"],
    ["Guides & Playbooks", "गाइड और प्लेबुक", "Guías y Playbooks", "Guides & Playbooks", "Leitfäden & Playbooks", "الأدلة والخطط", "ガイド＆プレイブック"],
    ["FAQ", "अक्सर पूछे जाने वाले प्रश्न", "Preguntas Frecuentes", "FAQ", "Häufige Fragen", "الأسئلة الشائعة", "よくある質問"],
    ["Menu", "मेनू", "Menú", "Menu", "Menü", "القائمة", "メニュー"],
    ["Book Free Consultation", "मुफ़्त परामर्श बुक करें", "Reservar Consulta Gratuita", "Consultation Gratuite", "Kostenlose Beratung", "احجز استشارة مجانية", "無料コンサルティング予約"],

    // Global Switcher Popover & Bar
    ["Global Preferences", "वैश्विक प्राथमिकताएँ", "Preferencias Globales", "Préférences Globales", "Globale Einstellungen", "التفضيلات العالمية", "グローバル設定"],
    ["Language & Script", "भाषा और लिपि", "Idioma y Escritura", "Langue & Écriture", "Sprache & Schrift", "اللغة والاتجاه", "言語・表記"],
    ["Currency & Billing", "मुद्रा और बिलिंग", "Moneda y Región", "Devise & Facturation", "Währung & Region", "العملة والفوترة", "通貨・請求エリア"],
    ["Appearance", "थीम मोड", "Apariencia", "Apparence", "Erscheinungsbild", "المظهر", "表示テーマ"],
    ["Light", "लाइट", "Claro", "Clair", "Hell", "فاتح", "ライト"],
    ["Dark", "डार्क", "Oscuro", "Sombre", "Dunkel", "داكن", "ダーク"],
    ["Live Studio Clocks", "लाइव ग्लोबल स्टूडियो", "Estudios en Vivo", "Studios en Direct", "Globale Zeitzonen", "المكاتب العالمية الآن", "世界の拠点時刻"],
    ["RTL", "RTL", "RTL", "RTL", "RTL", "من اليمين لليسار", "RTL"],

    // Hero & Core Homepage
    ["AI-First Creative & Growth", "AI-प्रथम क्रिएटिव और ग्रोथ", "Creatividad y Crecimiento con IA", "Créativité & Croissance IA", "KI-first Kreativität & Wachstum", "الإبداع والنمو بالذكاء الاصطناعي", "AIファーストのクリエイティブ＆成長支援"],
    ["Brands That Command Attention.", "ऐसे ब्रांड जो ध्यान आकर्षित करें।", "Marcas que Captan la Atención.", "Des Marques Qui Captivent.", "Marken, die Aufmerksamkeit beherrschen.", "علامات تجارية تفرض حضورها.", "注目を集めるブランドを。"],
    ["Systems That", "ऐसी प्रणालियाँ जो", "Sistemas que", "Des Systèmes Qui", "Systeme, die", "وأنظمة", "成果を生む"],
    ["Convert.", "कन्वर्ट करें।", "Convierten.", "Convertissent.", "Konvertieren.", "تحقق التحويل.", "システムを。"],
    ["Start Growth", "ग्रोथ शुरू करें", "Impulsar Crecimiento", "Lancer la Croissance", "Wachstum starten", "ابدأ النمو", "成長を加速"],
    ["Start Growth Campaign", "ग्रोथ कैंपेन शुरू करें", "Iniciar Campaña de Crecimiento", "Lancer une Campagne", "Wachstumskampagne starten", "ابدأ حملة النمو", "グロースキャンペーンを開始"],
    ["Sound Off", "आवाज़ बंद", "Sin Sonido", "Son Coupé", "Ton aus", "الصوت مغلق", "音声オフ"],
    ["Sound On", "आवाज़ चालू", "Con Sonido", "Son Activé", "Ton an", "الصوت يعمل", "音声オン"],
    ["500+ Campaigns & 107 Cities", "500+ अभियान और 107 शहर", "Más de 500 Campañas en 107 Ciudades", "500+ Campagnes & 107 Villes", "500+ Kampagnen & 107 Städte", "أكثر من 500 حملة و107 مدن", "500+ キャンペーン・107都市対応"],

    // Homepage Sections & Capabilities
    ["Scroll to Explore", "आगे देखने के लिए स्क्रॉल करें", "Desplaza para Explorar", "Faites Défiler", "Zum Entdecken scrollen", "مرّر للاستكشاف", "スクロールして探索"],
    ["01 // Capabilities", "01 // क्षमताएँ", "01 // Capacidades", "01 // Capacités", "01 // Kompetenzen", "01 // القدرات", "01 // 提供サービス"],
    ["Creative Strategy.", "क्रिएटिव रणनीति।", "Estrategia Creativa.", "Stratégie Créative.", "Kreative Strategie.", "استراتيجية إبداعية.", "クリエイティブ戦略。"],
    ["Engineered Growth.", "इंजीनियर्ड ग्रोथ।", "Crecimiento Ingenierizado.", "Croissance Structurée.", "Technisches Wachstum.", "نمو مدروس هندسياً.", "仕組み化された成長。"],
    ["Everything modern brands need to stand out, rank across AI search, and scale revenue sustainably.", "आधुनिक ब्रांडों को अलग दिखने, AI सर्च में रैंक करने और राजस्व बढ़ाने के लिए सब कुछ।", "Todo lo que las marcas modernas necesitan para destacar, posicionarse en IA y escalar ingresos.", "Tout ce dont les marques modernes ont besoin pour émerger et scaler dans la recherche IA.", "Alles, was moderne Marken brauchen, um in der KI-Suche zu ranken und Umsatz zu skalieren.", "كل ما تحتاجه العلامات الحديثة للتميز والظهور في محركات الذكاء الاصطناعي ومضاعفة الإيرادات.", "AI検索時代で選ばれ、持続的に収益を伸ばすための包括的ソリューション。"],
    ["Branding & Creative Studio", "ब्रांडिंग और क्रिएटिव स्टूडियो", "Estudio de Branding y Diseño", "Studio de Marque", "Branding & Kreativstudio", "استوديو الهوية التجارية", "ブランディング＆制作"],
    ["Digital Marketing & GEO", "डिजिटल मार्केटिंग और GEO", "Marketing Digital y GEO", "Marketing Digital & GEO", "Digital Marketing & GEO", "التسويق الرقمي وGEO", "デジタルマーケティング & GEO"],
    ["Websites & Conversion Funnels", "वेबसाइट और कन्वर्ज़न फ़नल", "Webs y Embudos de Conversión", "Sites Web & Entonnoirs", "Websites & Conversion-Funnels", "المواقع ومسارات التحويل", "Web制作＆コンバージョン導線"],
    ["Custom AI & Workflows", "कस्टम AI और वर्कफ़्लो", "IA y Flujos a Medida", "IA & Automatisations", "Individuelle KI & Workflows", "الذكاء الاصطناعي والأتمتة", "カスタムAI＆業務自動化"],
    ["Mobile Apps & Product UI", "मोबाइल ऐप और प्रोडक्ट UI", "Apps Móviles y Diseño UI", "Apps Mobiles & UI Produit", "Mobile Apps & Produkt-UI", "تطبيقات الجوال وواجهات المنتجات", "モバイルアプリ＆UI設計"],
    ["ERP, CRM & Cloud", "ERP, CRM और क्लाउड", "ERP, CRM y Nube", "ERP, CRM & Cloud", "ERP, CRM & Cloud", "أنظمة ERP وCRM والسحابة", "ERP・CRM・クラウド"],
    ["View Complete Services Hub", "सभी सेवाएँ हब देखें", "Ver Todos los Servicios", "Voir Tous nos Services", "Alle Services ansehen", "عرض جميع الخدمات", "全サービス一覧を見る"],

    // Estimator
    ["05 // Interactive Planner", "05 // इंटरैक्टिव प्लानर", "05 // Planificador Interactivo", "05 // Planificateur Interactif", "05 // Interaktiver Planer", "05 // المخطط التفاعلي", "05 // ROI シミュレーター"],
    ["Estimate Your Scope", "अपने प्रोजेक्ट का अनुमान लगाएँ", "Estima Tu Alcance", "Estimez Votre Projet", "Projektumfang berechnen", "قدّر نطاق مشروعك", "プロジェクト規模を試算"],
    ["Growth ROI.", "ग्रोथ ROI।", "ROI de Crecimiento.", "ROI de Croissance.", "Wachstums-ROI.", "عائد النمو.", "成長ROI。"],
    ["Primary Initiative", "मुख्य पहल", "Iniciativa Principal", "Initiative Principale", "Hauptinitiative", "المبادرة الرئيسية", "主な施策"],
    ["Manual Team Hours / Week", "मैनुअल टीम घंटे / सप्ताह", "Horas Manuales / Semana", "Heures Manuelles / Semaine", "Manuelle Teamstunden / Woche", "ساعات العمل اليدوي / أسبوع", "週あたりの手作業時間"],
    ["Monthly Qualified Lead / Ticket Volume", "मासिक लीड / टिकट वॉल्यूम", "Leads / Tickets Mensuales", "Leads / Tickets Mensuels", "Monatliche Leads / Tickets", "العملاء المحتملون / التذاكر شهرياً", "月間の見込み顧客・問い合わせ数"],
    ["Est. Capacity Gained", "अनुमानित समय बचत", "Capacidad Ganada Est.", "Capacité Gagnée Est.", "Gewonnene Kapazität", "السعة المكتسبة شهرياً", "創出される稼働時間"],
    ["Launch Window", "लॉन्च समयसीमा", "Plazo de Lanzamiento", "Délai de Lancement", "Startfenster", "مدة الإطلاق", "ローンチ目安期間"],
    ["Est. Value Unlocked / mo", "अनुमानित मासिक मूल्य लाभ", "Valor Desbloqueado Est. / mes", "Valeur Libérée Est. / mois", "Geschätzter Monatswert", "القيمة الشهرية المحققة", "月間の想定価値創出"],
    ["Target Sprint Window", "लक्षित स्प्रिंट अवधि", "Ventana del Sprint", "Fenêtre de Sprint", "Ziel-Sprintdauer", "إطار التنفيذ المستهدف", "目標スプリント期間"],
    ["Recommended Modules", "सुझाए गए मॉड्यूल", "Módulos Recomendados", "Modules Recommandés", "Empfohlene Module", "الوحدات الموصى بها", "推奨モジュール"],
    ["Lock Scope & Get Quote", "स्कोप लॉक करें और कोटेशन लें", "Definir Alcance y Cotizar", "Valider et Devis", "Umfang sichern & Angebot", "ثبّت النطاق واطلب السعر", "構成を確定してお見積り"],
    ["WhatsApp Scope", "WhatsApp पर भेजें", "Enviar por WhatsApp", "Envoyer sur WhatsApp", "Per WhatsApp senden", "إرسال عبر واتساب", "WhatsAppで相談"],
    ["Recommended Execution Stack:", "सुझाया गया निष्पादन स्टैक:", "Stack de Ejecución Recomendado:", "Stack Recommandée :", "Empfohlener Tech-Stack:", "البنية التنفيذية الموصى بها:", "推奨実行スタック："],
    ["Book Scope Audit with Estimate", "अनुमान के साथ ऑडिट बुक करें", "Reservar Auditoría con Estimación", "Réserver l'Audit avec Estimation", "Audit mit Schätzung buchen", "احجز تدقيق النطاق بالتقدير", "試算結果をもとに無料相談を予約"],

    // FAQs & General Headings
    ["08 // Answers", "08 // उत्तर", "08 // Preguntas", "08 // Réponses", "08 // Antworten", "08 // الأسئلة", "08 // よくある質問"],
    ["Clear Answers.", "स्पष्ट उत्तर।", "Respuestas Claras.", "Réponses Claires.", "Klare Antworten.", "إجابات واضحة.", "明確な回答。"],
    ["Quick Decisions.", "तेज़ निर्णय।", "Decisiones Rápidas.", "Décisions Rapides.", "Schnelle Entscheidungen.", "قرارات سريعة.", "迅速な意思決定。"],
    ["Direct answers on pricing, industries served, bundled engagements, and consultations.", "मूल्य निर्धारण, सेवा उद्योगों, बंडल पैकेज और परामर्श पर सीधे उत्तर।", "Respuestas directas sobre precios, industrias, paquetes combinados y consultas.", "Réponses directes sur les tarifs, secteurs, forfaits et consultations.", "Direkte Antworten zu Preisen, Branchen, Paketen und Beratung.", "إجابات مباشرة حول الأسعار والقطاعات والباقات المتكاملة والاستشارات.", "料金体系、対応業界、複合プラン、相談の流れについてお答えします。"],
    ["Explore Complete FAQ Directory", "सभी FAQ देखें", "Ver Directorio Completo de FAQ", "Voir Toute la FAQ", "Alle FAQ ansehen", "تصفح جميع الأسئلة الشائعة", "FAQ一覧を見る"],

    // Contact & Consultation
    ["Book Your Free", "बुक करें अपनी मुफ़्त", "Reserva Tu Llamada", "Réservez Votre Appel", "Buchen Sie Ihr Gratis-", "احجز مكالمتك", "無料戦略コールを"],
    ["Strategy Call", "रणनीति कॉल", "Estratégica Gratuita", "Stratégique Gratuit", "Strategiegespräch", "الاستراتيجية المجانية", "予約する"],
    ["Tell Us About Your Project", "हमें अपने प्रोजेक्ट के बारे में बताएँ", "Cuéntanos Sobre Tu Proyecto", "Parlez-Nous de Votre Projet", "Erzählen Sie von Ihrem Projekt", "أخبرنا عن مشروعك", "プロジェクトについてお聞かせください"],
    ["Direct Intake", "सीधा विवरण", "Registro Directo", "Prise de Contact", "Direkte Anfrage", "التواصل المباشر", "直接ヒアリング"],
    ["Name", "नाम", "Nombre", "Nom", "Name", "الاسم", "お名前"],
    ["Company Name", "कंपनी का नाम", "Empresa", "Entreprise", "Unternehmen", "اسم الشركة", "会社名"],
    ["Website URL", "वेबसाइट URL", "Sitio Web", "Site Web", "Website-URL", "رابط الموقع", "ウェブサイトURL"],
    ["Phone Number", "फ़ोन नंबर", "Teléfono", "Téléphone", "Telefonnummer", "رقم الهاتف", "電話番号"],
    ["Email Address", "ईमेल पता", "Correo Electrónico", "Adresse Email", "E-Mail-Adresse", "البريد الإلكتروني", "メールアドレス"],
    ["What do you need help with? (Select all that apply)", "आपको किस सेवा की आवश्यकता है? (लागू सभी चुनें)", "¿En qué necesitas ayuda? (Selecciona las opciones)", "De quoi avez-vous besoin ? (Sélection multiple)", "Wobei können wir helfen? (Mehrfachauswahl)", "في ماذا تحتاج إلى مساعدة؟ (اختر كل ما ينطبق)", "ご相談内容（複数選択可）"],
    ["Digital Marketing", "डिजिटल मार्केटिंग", "Marketing Digital", "Marketing Digital", "Digitales Marketing", "التسويق الرقمي", "デジタルマーケティング"],
    ["AI Development", "AI डेवलपमेंट", "Desarrollo de IA", "Développement IA", "KI-Entwicklung", "تطوير الذكاء الاصطناعي", "AI開発"],
    ["Branding & Graphics", "ब्रांडिंग और ग्राफ़िक्स", "Branding y Gráficos", "Branding & Graphisme", "Branding & Grafik", "الهوية والتصميم", "ブランディング＆デザイン"],
    ["Monthly Ad Budget (If applicable)", "मासिक विज्ञापन बजट (यदि लागू हो)", "Presupuesto Mensual (Opcional)", "Budget Mensuel (Si applicable)", "Monatliches Budget (Falls zutreffend)", "الميزانية الشهرية (إن وجدت)", "月間予算感（該当する場合）"],
    ["Preferred Callback Time", "कॉल करने का पसंदीदा समय", "Horario Preferido", "Horaire Souhaité", "Bevorzugte Rückrufzeit", "وقت الاتصال المفضل", "希望折り返し日時"],
    ["Schedule My Call", "मेरी कॉल शेड्यूल करें", "Programar Mi Llamada", "Planifier Mon Appel", "Gespräch vereinbaren", "جدولة مكالمتي", "通話予約を確定する"],
    ["Global HQ", "वैश्विक मुख्यालय", "Sede Global", "Siège Mondial", "Globaler Hauptsitz", "المقر الرئيسي العالمي", "グローバル本社"],
    ["Headquartered in India. Delivering globally.", "भारत में मुख्यालय। विश्व स्तर पर सेवाएँ।", "Con sede en India. Entregando a nivel global.", "Basé en Inde. Livraison mondiale.", "Hauptsitz in Indien. Weltweite Umsetzung.", "مقرنا في الهند ونخدم العملاء عالمياً.", "インド本社から世界標準の品質をお届けします。"],
    ["Submit Brief", "विवरण भेजें", "Enviar Brief", "Envoyer le Brief", "Briefing senden", "إرسال الملخص", "概要を送信"],
    ["4-Hour Triage", "4 घंटे में समीक्षा", "Evaluación en 4h", "Tri sous 4 Heures", "4-Stunden-Triage", "فرز خلال 4 ساعات", "4時間以内に一次確認"],
    ["Discovery Call", "डिस्कवरी कॉल", "Llamada Inicial", "Appel Découverte", "Kennenlerngespräch", "مكالمة استكشافية", "ヒアリング通話"],
    ["Sprint Kickoff", "स्प्रिंट शुरुआत", "Inicio del Sprint", "Lancement Sprint", "Sprint-Start", "انطلاق العمل", "スプリント開始"],
    ["Chat on WhatsApp", "WhatsApp पर चैट करें", "Chatear en WhatsApp", "Discuter sur WhatsApp", "Auf WhatsApp chatten", "تحدث عبر واتساب", "WhatsAppで相談"],
    ["Trusted By Companies In", "इन देशों की कंपनियों का भरोसा", "Empresas que Confían en", "Ils Nous Font Confiance", "Vertraut von Unternehmen in", "شركات تثق بنا في", "世界各国の導入企業"],
    ["01 // Start Your Growth Sprint", "01 // अपनी ग्रोथ स्प्रिंट शुरू करें", "01 // Inicia Tu Sprint", "01 // Lancez Votre Sprint", "01 // Wachstumssprint starten", "01 // ابدأ سباق النمو", "01 // グローススプリント開始"],
    ["Tech Consultation", "टेक परामर्श", "Consultoría Tech", "Consultation Tech", "Tech-Beratung", "استشارة تقنية", "技術コンサルティング"],
    ["Submit Proposal", "प्रस्ताव भेजें", "Enviar Propuesta", "Soumettre le Projet", "Anfrage absenden", "إرسال الطلب", "提案を依頼する"],

    // Footer & Newsletter
    ["Launch Your Growth Sprint", "अपनी ग्रोथ स्प्रिंट शुरू करें", "Lanza Tu Sprint de Crecimiento", "Lancez Votre Sprint", "Wachstumssprint starten", "أطلق سباق النمو الخاص بك", "グローススプリントを始めよう"],
    ["Ready to Command", "क्या आप नेतृत्व करने को तैयार हैं?", "¿Listo para Destacar?", "Prêt à Dominer ?", "Bereit für Führung?", "مستعد لقيادة السوق؟", "市場をリードする準備は？"],
    ["Attention?", "ध्यान केंद्रित करने को?", "¿Atención?", "L'Attention ?", "Aufmerksamkeit?", "الاهتمام؟", "準備はいいですか？"],
    ["Partner with Vybtek brand strategists, growth marketers, and AI engineers to capture organic search, paid pipeline, and category authority.", "ऑर्गेनिक सर्च, पेड पाइपलाइन और श्रेणी नेतृत्व हासिल करने के लिए Vybtek के ब्रांड रणनीतिकारों, ग्रोथ मार्केटर्स और AI इंजीनियरों के साथ जुड़ें।", "Asóciate con estrategas de marca, especialistas en crecimiento e ingenieros de IA de Vybtek para escalar resultados reales.", "Collaborez avec les stratèges de marque, marketeurs et ingénieurs IA de Vybtek pour dominer votre marché.", "Arbeiten Sie mit Vybtek-Markenstrategen, Growth-Marketern und KI-Ingenieuren für messbares Wachstum zusammen.", "شارك خبراء العلامة والتسويق والذكاء الاصطناعي في Vybtek للسيطرة على البحث والنمو.", "Vybtekのブランド戦略・グロース・AIエンジニアと組み、持続的な成長を実現しましょう。"],
    ["Book Free Strategy Call", "मुफ़्त रणनीति कॉल बुक करें", "Reservar Llamada Estratégica", "Appel Stratégique Gratuit", "Gratis Strategiegespräch", "احجز استشارة مجانية", "無料戦略コールを予約"],
    ["Request Quote", "कोटेशन मांगें", "Solicitar Presupuesto", "Demander un Devis", "Angebot anfordern", "اطلب عرض سعر", "お見積りを依頼"],
    ["Growth & AI Playbook Briefing", "ग्रोथ और AI प्लेबुक ब्रीफिंग", "Boletín de Crecimiento e IA", "Briefing Croissance & IA", "Wachstums- & KI-Briefing", "نشرة النمو والذكاء الاصطناعي", "成長＆AIプレイブック配信"],
    ["Work email address", "कार्य ईमेल पता", "Correo corporativo", "Email professionnel", "Geschäftliche E-Mail", "البريد الإلكتروني للعمل", "会社用メールアドレス"],
    ["Join", "जुड़ें", "Unirse", "Rejoindre", "Beitreten", "انضم", "登録"],
    ["Portfolio", "पोर्टफोलियो", "Portafolio", "Portfolio", "Portfolio", "معرض الأعمال", "制作実績"],
    ["Branding Studio", "ब्रांडिंग स्टूडियो", "Estudio de Marca", "Studio de Marque", "Branding-Studio", "استوديو الهوية", "ブランディング"],
    ["Marketing & GEO", "मार्केटिंग और GEO", "Marketing y GEO", "Marketing & GEO", "Marketing & GEO", "التسويق وGEO", "マーケティング & GEO"],
    ["AI Development", "AI डेवलपमेंट", "Desarrollo de IA", "Développement IA", "KI-Entwicklung", "تطوير الذكاء الاصطناعي", "AI開発"],
    ["Web Design & Dev", "वेब डिज़ाइन और डेव", "Diseño y Des. Web", "Design & Dév Web", "Webdesign & -Entwicklung", "تصميم وتطوير المواقع", "Web制作・開発"],
    ["Custom Software", "कस्टम सॉफ्टवेयर", "Software a Medida", "Logiciels Sur Mesure", "Individuelle Software", "برمجيات مخصصة", "カスタム開発"],
    ["UI/UX Systems", "UI/UX सिस्टम", "Sistemas UI/UX", "Systèmes UI/UX", "UI/UX-Systeme", "أنظمة UI/UX", "UI/UXシステム"],
    ["Cloud DevOps", "क्लाउड DevOps", "Cloud DevOps", "Cloud DevOps", "Cloud DevOps", "سحابة DevOps", "クラウドDevOps"],
    ["All Products", "सभी उत्पाद", "Todos los Productos", "Tous les Produits", "Alle Produkte", "جميع المنتجات", "製品一覧"],
    ["Healthcare", "स्वास्थ्य सेवा", "Salud", "Santé", "Gesundheitswesen", "الرعاية الصحية", "ヘルスケア"],
    ["Education", "शिक्षा", "Educación", "Éducation", "Bildung", "التعليم", "教育"],
    ["Real Estate", "रियल एस्टेट", "Bienes Raíces", "Immobilier", "Immobilien", "العقارات", "不動産"],
    ["E-Commerce", "ई-कॉमर्स", "Comercio Electrónico", "E-Commerce", "E-Commerce", "التجارة الإلكترونية", "EC・小売"],
    ["Manufacturing", "विनिर्माण", "Manufactura", "Industrie", "Fertigung", "التصنيع", "製造業"],
    ["Consultation", "परामर्श", "Consultoría", "Consultation", "Beratung", "استشارة", "コンサルテーション"],
    ["Site Directory", "साइट निर्देशिका", "Directorio del Sitio", "Plan du Site", "Seitenverzeichnis", "خريطة الموقع", "サイト一覧"],
    ["Privacy", "गोपनीयता", "Privacidad", "Confidentialité", "Datenschutz", "الخصوصية", "プライバシー"],
    ["Terms", "नियम", "Términos", "Conditions", "AGB", "الشروط", "利用規約"],
    ["Refund Policy", "रिफंड नीति", "Reembolsos", "Remboursement", "Erstattung", "سياسة الاسترداد", "返金ポリシー"],
    ["Cookie Policy", "कुकी नीति", "Cookies", "Cookies", "Cookies", "سياسة ملفات الارتباط", "Cookieポリシー"],
    ["Disclaimer", "अस्वीकरण", "Aviso Legal", "Mentions Légales", "Haftungsausschluss", "إخلاء المسؤولية", "免責事項"],
    ["© 2026 Vybtek IT Solutions. All Rights Reserved.", "© 2026 Vybtek IT Solutions. सर्वाधिकार सुरक्षित।", "© 2026 Vybtek IT Solutions. Todos los derechos reservados.", "© 2026 Vybtek IT Solutions. Tous droits réservés.", "© 2026 Vybtek IT Solutions. Alle Rechte vorbehalten.", "© 2026 Vybtek IT Solutions. جميع الحقوق محفوظة.", "© 2026 Vybtek IT Solutions. All Rights Reserved."],
    ["Explore Our Capabilities", "हमारी क्षमताएँ देखें", "Explorar Capacidades", "Découvrir Nos Services", "Kompetenzen entdecken", "اكتشف قدراتنا", "サービス詳細を見る"],
    ["Built to Scale Worldwide", "विश्व स्तर पर बढ़ने के लिए निर्मित", "Diseñado para Escalar Globalmente", "Conçu pour Grandir Mondialement", "Für globales Wachstum gebaut", "مصمم للتوسع عالمياً", "世界規模の成長に対応する設計"],

    // Core Subpage Headings & Split Spans
    ["Creative Studio.", "क्रिएटिव स्टूडियो।", "Estudio Creativo.", "Studio Créatif.", "Kreativstudio.", "استوديو إبداعي.", "クリエイティブスタジオ。"],
    ["Full-Stack Engineering.", "फुल-स्टैक इंजीनियरिंग।", "Ingeniería Full-Stack.", "Ingénierie Full-Stack.", "Full-Stack-Entwicklung.", "هندسة متكاملة.", "フルスタック開発。"],
    ["Full-Stack", "फुल-स्टैक", "Full-Stack", "Full-Stack", "Full-Stack", "متكاملة", "フルスタック"],
    ["Engineering.", "इंजीनियरिंग।", "Ingeniería.", "Ingénierie.", "Entwicklung.", "هندسة.", "開発。"],
    ["Every Discipline Connected Under One Roof.", "हर सेवा एक ही छत के नीचे जुड़ी हुई।", "Cada Disciplina Conectada Bajo Un Techo.", "Chaque Discipline Réunie Sous Un Toit.", "Jede Disziplin unter einem Dach.", "كل التخصصات تحت سقف واحد.", "すべての専門領域をワンストップで。"],
    ["Frequently Asked Questions", "अक्सर पूछे जाने वाले प्रश्न", "Preguntas Frecuentes", "Questions Fréquentes", "Häufig gestellte Fragen", "الأسئلة الشائعة", "よくある質問"],
    ["Proprietary Software", "मालिकाना सॉफ्टवेयर", "Software Propietario", "Logiciels Propriétaires", "Eigene Software", "برمجياتنا الخاصة", "自社開発ソフトウェア"],
    ["Industries We", "वे उद्योग जिन्हें हम", "Industrias que", "Industries Que Nous", "Branchen, die wir", "قطاعات", "私たちが変革する"],
    ["Transform", "बदलते हैं", "Transformamos", "Transformons", "Transformieren", "نُحدث فيها التحول", "業界"],
    ["Industries & Solutions", "उद्योग और समाधान", "Industrias y Soluciones", "Secteurs & Solutions", "Branchen & Lösungen", "القطاعات والحلول", "対応業界とソリューション"],
    ["Our Story", "हमारी कहानी", "Nuestra Historia", "Notre Histoire", "Unsere Geschichte", "قصتنا", "私たちの歩み"],
    ["Our Values", "हमारे मूल्य", "Nuestros Valores", "Nos Valeurs", "Unsere Werte", "قيمنا", "私たちの価値観"],
    ["What Our Customers Say", "हमारे ग्राहक क्या कहते हैं", "Qué Dicen Nuestros Clientes", "Témoignages Clients", "Kundenstimmen", "ماذا يقول عملاؤنا", "お客様の声"],
    ["Case Studies Built for Market Authority.", "बाज़ार नेतृत्व के लिए निर्मित केस स्टडीज़।", "Casos de Éxito para Liderar el Mercado.", "Études de Cas pour l'Autorité Marché.", "Fallstudien für Marktführerschaft.", "دراسات حالة لبناء الريادة السوقية.", "市場の信頼を築く導入事例。"],
    ["Campaigns & Platforms Proven in Market", "बाज़ार में सिद्ध अभियान और प्लेटफ़ॉर्म", "Campañas y Plataformas Probadas", "Campagnes & Plateformes Éprouvées", "Markterprobte Kampagnen & Plattformen", "حملات ومنصات أثبتت نجاحها", "市場で実証された施策と基盤"],
    ["Vybtek FAQ: Common Questions", "Vybtek FAQ: सामान्य प्रश्न", "FAQ de Vybtek: Preguntas Comunes", "FAQ Vybtek : Questions Courantes", "Vybtek FAQ: Häufige Fragen", "أسئلة Vybtek الشائعة", "Vybtek よくある質問"],
    ["Ask an Architect", "आर्किटेक्ट से पूछें", "Pregunta a un Arquitecto", "Demander à un Architecte", "Architekten fragen", "اسأل مهندس الحلول", "アーキテクトに相談"],
    ["Vybtek Careers: Engineer the Future", "Vybtek करियर: भविष्य का निर्माण करें", "Carreras en Vybtek: Crea el Futuro", "Carrières Vybtek : Créez le Futur", "Karriere bei Vybtek: Zukunft bauen", "وظائف Vybtek: صمم المستقبل", "Vybtek 採用情報：未来を創る"],
    ["Flexible Hours", "लचीले कार्य घंटे", "Horarios Flexibles", "Horaires Flexibles", "Flexible Zeiten", "ساعات عمل مرنة", "フレックスタイム"],
    ["Remote / Hybrid", "रिमोट / हाइब्रिड", "Remoto / Híbrido", "Télétravail / Hybride", "Remote / Hybrid", "عن بُعد / هجين", "リモート・ハイブリッド"],
    ["Career Growth", "करियर विकास", "Crecimiento Profesional", "Évolution de Carrière", "Karrierewachstum", "تطور مهني", "キャリア成長"],

    // Marketing-First Homepage Copy
    ["Full-Funnel Growth & Creative Marketing", "फुल-फ़नल ग्रोथ और क्रिएटिव मार्केटिंग", "Crecimiento Full-Funnel y Marketing", "Croissance Full-Funnel & Marketing", "Full-Funnel Wachstum & Marketing", "التسويق الإبداعي ونمو المبيعات", "フルファネル成長・クリエイティブマーケティング"],
    ["Marketing That", "ऐसी मार्केटिंग जो", "Marketing que", "Un Marketing Qui", "Marketing, das", "تسويق", "売上を伸ばす"],
    ["Scales Revenue.", "राजस्व बढ़ाए।", "Escala Ingresos.", "Multiplie Vos Revenus.", "Umsatz skaliert.", "يضاعف العوائد.", "マーケティング。"],
    ["01 // Growth Capabilities", "01 // ग्रोथ क्षमताएँ", "01 // Capacidades de Crecimiento", "01 // Leviers de Croissance", "01 // Wachstumskompetenzen", "01 // قدرات النمو والتسويق", "01 // 成長支援領域"],
    ["Marketing Magnetism.", "प्रभावशाली मार्केटिंग।", "Atracción de Marca.", "Attraction Marketing.", "Marketing-Anziehungskraft.", "جاذبية تسويقية.", "選ばれるマーケティング。"],
    ["Measurable Revenue.", "मापने योग्य राजस्व।", "Ingresos Medibles.", "Revenus Mesurables.", "Messbarer Umsatz.", "عوائد قابلة للقياس.", "確実な収益拡大。"],
    ["Digital Marketing & Paid Growth", "डिजिटल मार्केटिंग और पेड ग्रोथ", "Marketing Digital y Tráfico de Pago", "Marketing Digital & Acquisition", "Digital Marketing & Paid Growth", "التسويق الرقمي والإعلانات الممولة", "デジタル広告・グロース運用"],
    ["Search Dominance: SEO & GEO", "सर्च प्रभुत्व: SEO और GEO", "Dominio en Búsqueda: SEO y GEO", "Domination Recherche : SEO & GEO", "Such-Dominanz: SEO & GEO", "السيطرة على البحث: SEO وGEO", "検索対策：SEO ＆ AI最適化"],
    ["Commercial Video, Social & Ad Creative", "कमर्शियल वीडियो, सोशल और विज्ञापन क्रिएटिव", "Video Comercial, Social y Creativos", "Vidéo Commerciale & Créas Social", "Werbevideo, Social & Ad Creative", "فيديو تجاري وإعلانات إبداعية", "動画制作・SNS・広告クリエイティブ"],
    ["Technical Enablers:", "तकनीकी सहयोग:", "Soporte Técnico:", "Support Technique :", "Technische Basis:", "الدعم التقني المساند:", "技術基盤サポート："],
    ["Growth & Revenue Estimator", "ग्रोथ और राजस्व अनुमानक", "Estimador de Crecimiento e Ingresos", "Estimateur de Croissance & Revenus", "Wachstums- & Umsatzrechner", "حاسبة النمو والعائد", "成長＆売上インパクト試算"],
    ["Monthly Lead & Pipeline Opportunity", "मासिक लीड और पाइपलाइन लक्ष्य", "Oportunidad Mensual de Leads", "Potentiel Mensuel de Leads", "Monatliches Lead-Potenzial", "الفرص والعملاء المحتملون شهرياً", "月間の見込み顧客・商談規模"],

    // 5-Pillar Search & AI Ranking Stack (SEO · AEO · GEO · AIO · SXO)
    ["02 // Full-Spectrum Search & AI Ranking", "02 // संपूर्ण सर्च और AI रैंकिंग स्टैक", "02 // Posicionamiento Total en Búsqueda e IA", "02 // Référencement Global & IA", "02 // Ganzheitliches Search- & KI-Ranking", "02 // منظومة الظهور الشامل في البحث والذكاء الاصطناعي", "02 // 検索＆AIランキング総合戦略"],
    ["Rank Across Every Search Surface.", "हर सर्च और AI प्लेटफॉर्म पर रैंक करें।", "Posiciónate en Cada Canal de Búsqueda.", "Dominez Chaque Surface de Recherche.", "Auf jeder Suchoberfläche ranken.", "تصدّر كل منصات البحث والذكاء الاصطناعي.", "あらゆる検索・AI面で上位を獲得。"],
    ["SEO · Classic Search", "SEO · गूगल सर्च", "SEO · Búsqueda Clásica", "SEO · Recherche Classique", "SEO · Klassische Suche", "SEO · البحث الكلاسيكي", "SEO · 検索エンジン"],
    ["AEO · Answer Boxes", "AEO · डायरेक्ट उत्तर", "AEO · Respuestas Directas", "AEO · Réponses Directes", "AEO · Direkte Antworten", "AEO · الإجابات المباشرة", "AEO · 直接回答"],
    ["GEO · AI Citations", "GEO · AI उद्धरण", "GEO · Citas en IA", "GEO · Citations IA", "GEO · KI-Zitate", "GEO · استشهادات الذكاء الاصطناعي", "GEO · AI引用対策"],
    ["AIO · AI Scaling", "AIO · AI स्केलिंग", "AIO · Escala con IA", "AIO · Échelle par l'IA", "AIO · KI-Skalierung", "AIO · التوسع بالذكاء الاصطناعي", "AIO · AI活用最適化"],
    ["SXO · Search UX", "SXO · सर्च UX", "SXO · Experiencia SXO", "SXO · Expérience Recherche", "SXO · Such-Erlebnis UX", "SXO · تجربة البحث", "SXO · 検索体験UX"],
    ["Click Any Pillar to Inspect", "विवरण देखने के लिए चुनें", "Haz Clic para Inspeccionar", "Cliquez pour Explorer", "Klicken zum Prüfen", "اضغط لاستعراض التفاصيل", "各項目をクリックして確認"],
    ["What It Is", "यह क्या है", "Qué Es", "Ce Que C'est", "Was es ist", "ما هو", "概要・仕組み"],
    ["How Vybtek Ranks You", "Vybtek आपको कैसे रैंक करता है", "Cómo Te Posiciona Vybtek", "Comment Vybtek Vous Classe", "Wie Vybtek Sie rankt", "كيف ترفعك Vybtek في النتائج", "Vybtekの上位表示手法"],
    ["Search Engine Optimization", "सर्च इंजन ऑप्टिमाइजेशन", "Optimización en Buscadores", "Optimisation pour les Moteurs", "Suchmaschinenoptimierung", "تحسين محركات البحث", "検索エンジン最適化"],
    ["Answer Engine Optimization", "आंसर इंजन ऑप्टिमाइजेशन", "Optimización para Respuestas", "Optimisation pour Réponses", "Antwortmaschinen-Optimierung", "تحسين محركات الإجابة", "アンサーエンジン最適化"],
    ["Generative Engine Optimization", "जनरेटिव इंजन ऑप्टिमाइजेशन", "Optimización Generativa", "Optimisation Générative", "Generative Engine Optimization", "تحسين محركات الذكاء التوليدي", "生成AIエンジン最適化"],
    ["AI Optimization", "AI ऑप्टिमाइजेशन", "Optimización con IA", "Optimisation par l'IA", "KI-Optimierung", "التحسين بالذكاء الاصطناعي", "AI活用最適化"],
    ["Search Experience Optimization", "सर्च एक्सपीरियंस ऑप्टिमाइजेशन", "Experiencia de Búsqueda", "Expérience de Recherche", "Sucherlebnis-Optimierung", "تحسين تجربة البحث", "検索体験最適化"],
    ["Get Free 5-Pillar Audit", "मुफ़्त 5-स्तंभ ऑडिट पाएँ", "Auditoría Gratuita 5 Pilares", "Audit Gratuit 5 Piliers", "Gratis 5-Säulen-Audit", "احصل على تدقيق مجاني", "無料5領域診断を受ける"],
    ["03 // Verified Case Work", "03 // प्रमाणित केस स्टडीज़", "03 // Casos Verificados", "03 // Cas Clients Vérifiés", "03 // Verifizierte Fallstudien", "03 // أعمال وحالات موثقة", "03 // 実績・導入事例"],
    ["04 // Why Vybtek", "04 // Vybtek ही क्यों", "04 // Por Qué Vybtek", "04 // Pourquoi Vybtek", "04 // Warum Vybtek", "04 // لماذا Vybtek", "04 // Vybtekが選ばれる理由"],
    ["05 // How We Grow Brands", "05 // हम ब्रांड कैसे बढ़ाते हैं", "05 // Cómo Hacemos Crecer Marcas", "05 // Notre Méthode de Croissance", "05 // Wie wir Marken skalieren", "05 // كيف ننمي العلامات التجارية", "05 // ブランド成長プロセス"],
    ["06 // Expert Insights", "06 // विशेषज्ञ उत्तर", "06 // Perspectivas Expertas", "06 // Éclairages d'Experts", "06 // Experten-Antworten", "06 // رؤى وإجابات الخبراء", "06 // よくある質問・知見"],
    ["Home", "होम", "Inicio", "Accueil", "Start", "الرئيسية", "ホーム"],
    ["Growth", "ग्रोथ", "Crecimiento", "Croissance", "Wachstum", "النمو", "成長"],
    ["Explore", "एक्सप्लोर", "Explorar", "Explorer", "Entdecken", "استكشف", "探索"],
    ["Work", "काम", "Proyectos", "Projets", "Projekte", "الأعمال", "実績"],
    ["Chat", "चैट", "Chat", "Chat", "Chat", "محادثة", "チャット"],
  ];

  // Build normalized lookup maps once
  const TRANSLATIONS = new Map();
  DICT_ENTRIES.forEach((row) => {
    const key = normalizeStr(row[0]);
    TRANSLATIONS.set(key, row);
  });

  // Track original English values safely so repeated toggles stay 100% lossless
  const ORIGINAL_TEXT_NODES = new WeakMap();
  const ORIGINAL_ATTRS = new WeakMap();
  const LOADED_FONTS = new Set();
  let clockInterval = null;

  function normalizeStr(str) {
    return String(str || "")
      .replace(/\u00a0/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getStored(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (_) {
      return fallback;
    }
  }

  function setStored(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (_) {}
  }

  function getLangMeta(code) {
    return LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
  }

  function getCurrencyMeta(code) {
    return CURRENCIES[code] || CURRENCIES.USD;
  }

  function getState() {
    const theme = getStored(STORAGE.theme, "light") === "dark" ? "dark" : "light";
    const langCode = getStored(STORAGE.lang, "en");
    const currencyCode = getStored(STORAGE.currency, "USD");
    return {
      theme,
      lang: getLangMeta(langCode).code,
      currency: getCurrencyMeta(currencyCode).code,
    };
  }

  function loadLocaleFont(langMeta) {
    if (!langMeta.font || LOADED_FONTS.has(langMeta.font)) return;
    LOADED_FONTS.add(langMeta.font);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${langMeta.font}&display=swap`;
    document.head.appendChild(link);
  }

  function formatMoney(amountUsd, currencyCode, compact) {
    const cur = getCurrencyMeta(currencyCode);
    const converted = Math.round((Number(amountUsd) || 0) * cur.rate);
    try {
      const opts = {
        style: "currency",
        currency: cur.code,
        maximumFractionDigits: 0,
      };
      if (compact && Math.abs(converted) >= 1000) {
        opts.notation = "compact";
        opts.maximumFractionDigits = 1;
      }
      return new Intl.NumberFormat(cur.locale, opts).format(converted);
    } catch (_) {
      return cur.symbol + converted.toLocaleString();
    }
  }

  // ═══════════════════════════════════════════════════════
  // 1. THEME ENGINE (LIGHT / DARK + REAL-LIFE SKY TRANSITION)
  // ═══════════════════════════════════════════════════════
  let activeViewTransition = null;
  let celestialTimer = null;

  function commitTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.style.colorScheme = resolved;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", resolved === "dark" ? "#060B18" : "#F6F9FE");
    }
    setStored(STORAGE.theme, resolved);
    syncControlsUI();
    window.dispatchEvent(new CustomEvent("vybtek:theme-changed", { detail: { theme: resolved } }));
  }

  function showCelestialVeil(resolved, x, y) {
    let veil = document.getElementById("vt-celestial-veil");
    if (veil) veil.remove();
    veil = document.createElement("div");
    veil.id = "vt-celestial-veil";
    veil.setAttribute("aria-hidden", "true");
    veil.style.setProperty("--vt-wx", `${Math.round(x)}px`);
    veil.style.setProperty("--vt-wy", `${Math.round(y)}px`);
    veil.className = resolved === "dark" ? "vt-veil-night" : "vt-veil-day";
    document.body.appendChild(veil);
    window.clearTimeout(celestialTimer);
    celestialTimer = window.setTimeout(() => {
      if (veil && veil.parentNode) veil.remove();
    }, 900);
  }

  function pulseSwitchKnobs() {
    document.querySelectorAll(".vt-sky-switch").forEach((sw) => {
      sw.classList.remove("vt-switch-pop");
      void sw.offsetWidth;
      sw.classList.add("vt-switch-pop");
      window.setTimeout(() => sw.classList.remove("vt-switch-pop"), 600);
    });
  }

  function applyTheme(theme, opts) {
    const resolved = theme === "dark" ? "dark" : "light";
    const animate = !!(opts && opts.animate);
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!animate || reducedMotion || document.documentElement.getAttribute("data-theme") === resolved) {
      commitTheme(resolved);
      return;
    }

    let x = window.innerWidth - 96;
    let y = 32;
    if (opts.originEl && typeof opts.originEl.getBoundingClientRect === "function") {
      const r = opts.originEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
    } else if (typeof opts.clientX === "number" && opts.clientX > 0) {
      x = opts.clientX;
      y = opts.clientY;
    }

    pulseSwitchKnobs();
    showCelestialVeil(resolved, x, y);

    if (typeof document.startViewTransition === "function") {
      if (activeViewTransition) {
        try {
          activeViewTransition.skipTransition();
        } catch (_) {}
      }
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      const vt = document.startViewTransition(() => {
        commitTheme(resolved);
      });
      activeViewTransition = vt;
      vt.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 780,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});
      vt.finished.finally(() => {
        if (activeViewTransition === vt) activeViewTransition = null;
      });
      return;
    }

    // Smooth CSS fade fallback when View Transitions API is unavailable
    document.documentElement.classList.add("vt-theme-fading");
    commitTheme(resolved);
    window.setTimeout(() => {
      document.documentElement.classList.remove("vt-theme-fading");
    }, 640);
  }

  // ═══════════════════════════════════════════════════════
  // 2. TRANSLATION & RTL ENGINE
  // ═══════════════════════════════════════════════════════
  function translateString(raw, langCode) {
    const idx = LANG_INDEX[langCode] ?? 0;
    if (idx === 0) return raw;
    const trimmed = normalizeStr(raw);
    if (!trimmed) return raw;

    const hit = TRANSLATIONS.get(trimmed);
    if (hit && hit[idx]) {
      const lead = raw.match(/^\s*/)[0];
      const trail = raw.match(/\s*$/)[0];
      return lead + hit[idx] + trail;
    }

    // Also match dynamic time/unit fragments where helpful
    if (trimmed === "Mon – Fri: 9:00 AM – 6:00 PM IST") {
      const hrs = {
        hi: "सोम – शुक्र: सुबह 9:00 – शाम 6:00 IST",
        es: "Lun – Vie: 9:00 AM – 6:00 PM IST",
        fr: "Lun – Ven : 9h00 – 18h00 IST",
        de: "Mo – Fr: 9:00 – 18:00 Uhr IST",
        ar: "الإثنين – الجمعة: 9:00 ص – 6:00 م IST",
        ja: "月〜金：9:00〜18:00（IST）",
      };
      return raw.replace(trimmed, hrs[langCode] || trimmed);
    }
    if (/^\d+\s+hrs\/wk$/i.test(trimmed)) {
      const unit = { hi: "घंटे/सप्ताह", es: "h/sem", fr: "h/sem", de: "Std/Woche", ar: "ساعة/أسبوع", ja: "時間/週" }[langCode];
      if (unit) return trimmed.replace(/hrs\/wk/i, unit);
    }
    if (/^\d+\s+hrs\/mo$/i.test(trimmed)) {
      const unit = { hi: "घंटे/माह", es: "h/mes", fr: "h/mois", de: "Std/Monat", ar: "ساعة/شهر", ja: "時間/月" }[langCode];
      if (unit) return trimmed.replace(/hrs\/mo/i, unit);
    }
    return raw;
  }

  function applyTranslationsToRoot(root, langCode) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "CODE" || tag === "PRE" || tag === "SVG" || tag === "TEXTAREA") {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.closest("[data-no-i18n='true']") || parent.classList.contains("vt-clock-val")) {
          return NodeFilter.FILTER_REJECT;
        }
        return normalizeStr(node.nodeValue).length ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });

    const nodes = [];
    let cur;
    while ((cur = walker.nextNode())) nodes.push(cur);

    nodes.forEach((node) => {
      if (!ORIGINAL_TEXT_NODES.has(node)) {
        ORIGINAL_TEXT_NODES.set(node, node.nodeValue);
      }
      const orig = ORIGINAL_TEXT_NODES.get(node);
      const nextVal = langCode === "en" ? orig : translateString(orig, langCode);
      if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
    });

    // Translate placeholders & aria-labels inside root
    root.querySelectorAll("[placeholder], [data-i18n-ph]").forEach((el) => {
      if (el.closest("[data-no-i18n='true']")) return;
      let saved = ORIGINAL_ATTRS.get(el);
      if (!saved) {
        saved = { placeholder: el.getAttribute("placeholder") };
        ORIGINAL_ATTRS.set(el, saved);
      }
      if (saved.placeholder) {
        el.setAttribute("placeholder", langCode === "en" ? saved.placeholder : translateString(saved.placeholder, langCode));
      }
    });
  }

  function applyLanguage(langCode) {
    const meta = getLangMeta(langCode);
    loadLocaleFont(meta);
    document.documentElement.setAttribute("lang", meta.code);
    document.documentElement.setAttribute("dir", meta.dir);
    document.documentElement.dataset.lang = meta.code;
    setStored(STORAGE.lang, meta.code);

    ["special-header", "special-footer", "#vybtek-mobile-drawer", "main", ".vt-mobile-cta-bar", "#vt-app-sheet"].forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => applyTranslationsToRoot(el, meta.code));
    });

    updateCurrencySurfaces();
    syncControlsUI();
    window.dispatchEvent(new CustomEvent("vybtek:language-changed", { detail: meta }));
  }

  // ═══════════════════════════════════════════════════════
  // 3. CURRENCY & GLOBAL PRICING SURFACES
  // ═══════════════════════════════════════════════════════
  function updateCurrencySurfaces() {
    const { currency, lang } = getState();
    const cur = getCurrencyMeta(currency);

    // Update any declarative [data-price-usd] nodes
    document.querySelectorAll("[data-price-usd]").forEach((el) => {
      const usd = Number(el.getAttribute("data-price-usd"));
      if (!Number.isNaN(usd)) {
        el.textContent = formatMoney(usd, cur.code, el.hasAttribute("data-price-compact"));
      }
    });

    // Update Contact Form monthly ad budget tiers dynamically while submitting standardized value
    const budgetSelect = document.getElementById("contactBudget");
    if (budgetSelect) {
      const tiers = [
        { val: "", labelEn: "— Select budget —" },
        { val: "Under $1,000", maxUsd: 1000, mode: "under" },
        { val: "$1,000 - $5,000", minUsd: 1000, maxUsd: 5000, mode: "range" },
        { val: "$5,000 - $10,000", minUsd: 5000, maxUsd: 10000, mode: "range" },
        { val: "$10,000+", minUsd: 10000, mode: "plus" },
      ];
      const prefix = {
        en: "Under ",
        hi: "से कम ",
        es: "Menos de ",
        fr: "Moins de ",
        de: "Unter ",
        ar: "أقل من ",
        ja: "未満 ",
      }[lang] || "Under ";

      Array.from(budgetSelect.options).forEach((opt, i) => {
        const tier = tiers[i];
        if (!tier) return;
        if (tier.mode === "under") {
          const fmt = formatMoney(tier.maxUsd, cur.code, false);
          opt.textContent = lang === "ja" ? `${fmt}${prefix}` : `${prefix}${fmt}`;
        } else if (tier.mode === "range") {
          opt.textContent = `${formatMoney(tier.minUsd, cur.code, false)} - ${formatMoney(tier.maxUsd, cur.code, false)}`;
        } else if (tier.mode === "plus") {
          opt.textContent = `${formatMoney(tier.minUsd, cur.code, false)}+`;
        }
      });
    }

    // Update Estimator Value Readout if present on homepage (sync directly to computed saved hours)
    const valueOut = document.getElementById("est-value-out");
    const savedOut = document.getElementById("est-saved-out");
    if (valueOut) {
      const savedHrs = parseInt((savedOut && savedOut.textContent) || "132", 10) || 132;
      const monthlyUsdUnlocked = savedHrs * 55;
      valueOut.textContent = formatMoney(monthlyUsdUnlocked, cur.code, false);
    }
  }

  function applyCurrency(currencyCode) {
    const cur = getCurrencyMeta(currencyCode);
    setStored(STORAGE.currency, cur.code);
    updateCurrencySurfaces();
    syncControlsUI();
    window.dispatchEvent(new CustomEvent("vybtek:currency-changed", { detail: cur }));
  }

  // ═══════════════════════════════════════════════════════
  // 4. LIVE GLOBAL STUDIO CLOCKS & VISITOR TIMEZONE HINT
  // ═══════════════════════════════════════════════════════
  function updateClocks() {
    const now = new Date();
    HUBS.forEach((hub) => {
      document.querySelectorAll(`[data-vt-clock="${hub.id}"]`).forEach((el) => {
        try {
          el.textContent = new Intl.DateTimeFormat("en-US", {
            timeZone: hub.zone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(now);
        } catch (_) {}
      });
    });

    const tzHint = document.getElementById("vt-detected-tz");
    if (tzHint) {
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
        tzHint.textContent = tz;
      } catch (_) {}
    }
  }

  // ═══════════════════════════════════════════════════════
  // 5. CONTROLS UI SYNC & EVENT WIRING
  // ═══════════════════════════════════════════════════════
  function syncControlsUI() {
    const { theme, lang, currency } = getState();
    const curMeta = getCurrencyMeta(currency);

    // Header, Mobile & Footer theme switches
    document.querySelectorAll("[data-vt-theme-btn]").forEach((btn) => {
      const icon = btn.querySelector("i.fas");
      if (icon) {
        icon.className = theme === "dark" ? "fas fa-sun text-[#00C8FF] text-sm" : "fas fa-moon text-[#00C8FF] text-sm";
      }
      const lbl = btn.querySelector("[data-vt-theme-label]");
      if (lbl) {
        lbl.textContent = theme === "dark" ? "Night" : "Day";
      }
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to Day Mode" : "Switch to Night Mode");
      btn.setAttribute("title", theme === "dark" ? "Switch to Day Mode" : "Switch to Night Mode");
      btn.setAttribute("aria-pressed", String(theme === "dark"));
    });

    // Global trigger badges
    document.querySelectorAll("[data-vt-global-badge]").forEach((el) => {
      el.textContent = `${lang.toUpperCase()} · ${curMeta.symbol}`;
    });

    // Active highlight on Language & Currency & Theme buttons inside popover / drawer / footer
    document.querySelectorAll("[data-vt-set-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-vt-set-lang") === lang;
      btn.classList.toggle("vt-pill-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-vt-set-currency]").forEach((btn) => {
      const active = btn.getAttribute("data-vt-set-currency") === curMeta.code;
      btn.classList.toggle("vt-pill-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-vt-set-theme]").forEach((btn) => {
      const active = btn.getAttribute("data-vt-set-theme") === theme;
      btn.classList.toggle("vt-pill-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function closeAllPopovers() {
    document.querySelectorAll("[data-vt-global-popover]").forEach((pop) => {
      pop.classList.add("hidden");
    });
    document.querySelectorAll("[data-vt-global-trigger]").forEach((trig) => {
      trig.setAttribute("aria-expanded", "false");
    });
  }

  function bindGlobalEvents() {
    if (document.documentElement.dataset.vybtekGlobalBound === "1") return;
    document.documentElement.dataset.vybtekGlobalBound = "1";

    document.addEventListener("click", (e) => {
      const themeBtn = e.target.closest("[data-vt-theme-btn]");
      if (themeBtn) {
        const next = getState().theme === "dark" ? "light" : "dark";
        applyTheme(next, { animate: true, originEl: themeBtn, clientX: e.clientX, clientY: e.clientY });
        return;
      }

      const setThemeBtn = e.target.closest("[data-vt-set-theme]");
      if (setThemeBtn) {
        applyTheme(setThemeBtn.getAttribute("data-vt-set-theme"), { animate: true, originEl: setThemeBtn, clientX: e.clientX, clientY: e.clientY });
        return;
      }

      const setLangBtn = e.target.closest("[data-vt-set-lang]");
      if (setLangBtn) {
        applyLanguage(setLangBtn.getAttribute("data-vt-set-lang"));
        return;
      }

      const setCurBtn = e.target.closest("[data-vt-set-currency]");
      if (setCurBtn) {
        applyCurrency(setCurBtn.getAttribute("data-vt-set-currency"));
        return;
      }

      const trigger = e.target.closest("[data-vt-global-trigger]");
      if (trigger) {
        const pop = document.getElementById("vt-global-popover");
        if (!pop) return;
        const isHidden = pop.classList.contains("hidden");
        closeAllPopovers();
        if (isHidden) {
          pop.classList.remove("hidden");
          trigger.setAttribute("aria-expanded", "true");
          updateClocks();
        }
        return;
      }

      // Close popover when clicking outside
      if (!e.target.closest("#vt-global-popover") && !e.target.closest("[data-vt-global-trigger]")) {
        closeAllPopovers();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllPopovers();
    });

    // Keep estimator ROI value in sync when homepage sliders move
    document.addEventListener("input", (e) => {
      if (e.target && (e.target.id === "est-hours" || e.target.id === "est-leads")) {
        updateCurrencySurfaces();
      }
    });
    document.addEventListener("change", (e) => {
      if (e.target && e.target.id === "est-focus") {
        updateCurrencySurfaces();
      }
    });
  }

  function injectGlobalPopover() {
    if (document.getElementById("vt-global-popover")) return;
    const pop = document.createElement("div");
    pop.id = "vt-global-popover";
    pop.setAttribute("data-vt-global-popover", "true");
    pop.setAttribute("data-no-i18n", "true");
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "Global Language, Theme & Currency Preferences");
    pop.className = "hidden fixed rounded-3xl border shadow-2xl p-5 backdrop-blur-xl vt-popover-surface";
    pop.innerHTML = `
      <div class="flex items-center justify-between gap-2 pb-3 mb-4 border-b vt-popover-border">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse"></span>
          <span class="font-mono text-[10px] font-bold uppercase tracking-[0.16em] vt-popover-kicker">Global Preferences</span>
        </div>
        <div class="inline-flex rounded-full p-0.5 vt-popover-segment">
          <button type="button" data-vt-set-theme="light" class="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider transition-all vt-pref-pill flex items-center gap-1.5 min-h-[30px]">
            <i class="fas fa-sun text-[#0052CC]" aria-hidden="true"></i> Light
          </button>
          <button type="button" data-vt-set-theme="dark" class="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider transition-all vt-pref-pill flex items-center gap-1.5 min-h-[30px]">
            <i class="fas fa-moon text-[#00C8FF]" aria-hidden="true"></i> Dark
          </button>
        </div>
      </div>

      <div class="mb-4">
        <div class="font-mono text-[10px] font-bold uppercase tracking-[0.16em] vt-popover-muted mb-2">Language &amp; Script (LTR / RTL)</div>
        <div class="grid grid-cols-2 gap-1.5">
          ${LANGUAGES.map((l) => `
            <button type="button" data-vt-set-lang="${l.code}" class="vt-pref-pill flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs font-semibold transition-all min-h-[36px]">
              <span>${l.native}</span>
              <span class="font-mono text-[9px] uppercase opacity-70">${l.code}${l.dir === "rtl" ? " · RTL" : ""}</span>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="mb-4">
        <div class="font-mono text-[10px] font-bold uppercase tracking-[0.16em] vt-popover-muted mb-2">Currency &amp; Region</div>
        <div class="grid grid-cols-5 gap-1.5">
          ${Object.values(CURRENCIES).map((c) => `
            <button type="button" data-vt-set-currency="${c.code}" title="${c.region}" class="vt-pref-pill flex flex-col items-center justify-center py-2 px-1 rounded-xl font-mono text-[10px] font-bold transition-all min-h-[42px]">
              <span class="text-xs leading-none mb-0.5">${c.symbol}</span>
              <span class="text-[9px] opacity-80">${c.code}</span>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="pt-3 border-t vt-popover-border">
        <div class="font-mono text-[10px] font-bold uppercase tracking-[0.16em] vt-popover-muted mb-2">Live Studio Clocks</div>
        <div class="grid grid-cols-2 gap-2">
          ${HUBS.map((h) => `
            <div class="flex items-center justify-between px-2.5 py-1.5 rounded-xl vt-popover-clockbox text-[11px]">
              <span class="font-semibold truncate">${h.city}</span>
              <span class="font-mono font-bold vt-clock-val" data-vt-clock="${h.id}">--:--</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
    document.body.appendChild(pop);
  }

  function init() {
    injectGlobalPopover();
    bindGlobalEvents();
    const state = getState();
    applyTheme(state.theme);
    applyLanguage(state.lang);
    applyCurrency(state.currency);
    updateClocks();
    if (!clockInterval) {
      clockInterval = window.setInterval(updateClocks, 30000);
    }
  }

  window.VybtekGlobal = {
    LANGUAGES,
    CURRENCIES,
    HUBS,
    getState,
    setTheme: applyTheme,
    setLanguage: applyLanguage,
    setCurrency: applyCurrency,
    updateCurrency: updateCurrencySurfaces,
    formatMoney,
    refresh: init,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
