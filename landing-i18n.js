/* Detour Post — 12-Language Landing Page Switcher
 * Default HTML is verbatim English for SEO, JSON-LD, and no-JS environments.
 * Switching language updates all visible copy on this page and points top/footer
 * Privacy, Terms, and Support links to the matching locale files.
 */
(function () {
  var SUPPORTED = [
    { code: 'en', label: 'English' },
    { code: 'zh-Hans', label: '简体中文' },
    { code: 'zh-Hant', label: '繁體中文' },
    { code: 'ja', label: '日本語' },
    { code: 'ko', label: '한국어' },
    { code: 'es', label: 'Español' },
    { code: 'de', label: 'Deutsch' },
    { code: 'fr', label: 'Français' },
    { code: 'pt-BR', label: 'Português (Brasil)' },
    { code: 'th', label: 'ไทย' },
    { code: 'id', label: 'Bahasa Indonesia' },
    { code: 'ru', label: 'Русский' }
  ];

  var COPY = {
    'en': {
      title: 'Detour Post: Letters Gone Slow',
      brand: 'Detour Post',
      footerBrand: 'Detour Post: Letters Gone Slow',
      navPrivacy: 'Privacy',
      navTerms: 'Terms',
      navSupport: 'Support',
      navAllLegal: 'All legal documents',
      kicker: 'iOS 17+ · Ages 17+ · End-to-End Encrypted',
      heroTitle: 'Slow letters for the people you know.',
      heroP1: 'Write to a partner or a close friend—someone you already know, not a stranger you matched with.',
      heroP2: 'A courier carries your letter the real distance between your two cities: a few hours across town, or several days across the world.',
      heroP3: 'There is no chat, no read receipts, and only the two of you can read what you send.',
      comingSoon: 'Coming soon to the App Store',
      heroSupportPrefix: 'Questions or support:',
      pricingLabel: 'Pricing',
      pricingText: 'It is free to download, and receiving letters is always free. In the app, 1 coin is $0.49 and 10 coins are $4.90. An optional monthly membership is $3.99 for the first month if you are eligible, then $5.99 a month.',
      faqHeading: 'Questions',
      faq1Q: 'Is Detour Post free?',
      faq1A: 'It is free to download, and receiving letters is always free. Coins and an optional monthly membership are sold in the app.',
      faq2Q: 'Who can send me letters?',
      faq2A: 'Only people you have already connected with using an invitation code. There are no stranger requests and no public feed.',
      faq3Q: 'Can anyone else read my letters?',
      faq3A: 'Letters and photos are end-to-end encrypted. Only you and the person you write to can read them.',
      faq4Q: 'What is scheduled delivery?',
      faq4A: 'You pick a date and time, such as a birthday, and the letter arrives then. Members get scheduled delivery free. Without a membership, each scheduled letter uses one Scheduled Time, which you buy with coins.',
      faq5Q: 'Where is it available?',
      faq5A: 'In 174 countries and regions, not including mainland China. It is for iOS 17 or later, and the age rating is 17+.',
      faq6Q: 'What does membership include?',
      faq6A: 'While it is active, stamps, letter paper, decorations, and scheduled delivery are free to use. Eligible new members get a first-month offer. It renews automatically until you cancel in your App Store account settings.',
      footerSupportPrefix: 'Support & contact:',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms of Service',
      footerSupport: 'Support',
      footerAllLegal: 'All legal documents',
      footerLocalesTitle: 'Legal & Support in 12 Languages',
      screenshotAlt: 'Detour Post iOS app Station screen showing illustrated scenic letter paper, envelopes, and bottom navigation tabs'
    },
    'zh-Hans': {
      title: '锦书谁寄：寄给熟人的慢信',
      brand: '锦书谁寄',
      footerBrand: '锦书谁寄 · Detour Post',
      navPrivacy: '隐私政策',
      navTerms: '使用条款',
      navSupport: '使用帮助',
      navAllLegal: '全部法律文件',
      kicker: 'iOS 17+ · 17+ 年龄分级 · 端到端加密',
      heroTitle: '写给熟人的慢信。',
      heroP1: '写给伴侣或好友——写给你本来就认识的人，不是匹配来的陌生人。',
      heroP2: '信使会沿着两座城市之间的真实距离送信：同城几个小时，跨国则要几天。',
      heroP3: '没有聊天窗口，没有已读回执，寄出的内容只有你们两个人能看。',
      comingSoon: '即将上架 App Store',
      heroSupportPrefix: '问题与支持：',
      pricingLabel: '价格说明',
      pricingText: '应用免费下载，收信始终免费。应用内 1 金币为 $0.49，10 金币为 $4.90。可选的月会员符合首购资格时首月 $3.99，之后每月 $5.99。',
      faqHeading: '常见问题',
      faq1Q: '锦书谁寄免费吗？',
      faq1A: '下载免费，收信也始终免费。应用内提供金币和可选的月会员。',
      faq2Q: '谁可以给我寄信？',
      faq2A: '只有通过邀请码与你建立往来的人。没有陌生人申请，也没有公开广场。',
      faq3Q: '别人能看到我的信吗？',
      faq3A: '信件正文与照片均采用端到端加密，只有你和收信人能阅读。',
      faq4Q: '什么是定时送达？',
      faq4A: '你可以指定日期和时间（比如生日），信件会按时送达。会员可免费使用定时送达；非会员每封定时信消耗 1 份「约定时刻」，可用金币兑换。',
      faq5Q: '在哪些地区提供？',
      faq5A: '覆盖 174 个国家与地区，不含中国大陆。支持 iOS 17 及以上系统，年龄分级为 17+。',
      faq6Q: '月会员包含什么？',
      faq6A: '会员有效期内，邮票、信纸、装饰和定时送达均可免费使用。符合条件的新会员享有首月优惠。订阅会自动续费，可随时在 App Store 账户设置中取消。',
      footerSupportPrefix: '支持与联系：',
      footerPrivacy: '隐私政策',
      footerTerms: '使用条款',
      footerSupport: '使用帮助',
      footerAllLegal: '全部法律文件',
      footerLocalesTitle: '12 种语言法律与支持页面',
      screenshotAlt: '锦书谁寄 iOS 应用驿站界面截图，展示手绘典藏信纸、信封与底部导航栏'
    },
    'zh-Hant': {
      title: '錦書誰寄：寄給熟人的慢信',
      brand: '錦書誰寄',
      footerBrand: '錦書誰寄 · Detour Post',
      navPrivacy: '隱私政策',
      navTerms: '使用者條款',
      navSupport: '使用協助',
      navAllLegal: '全部法律文件',
      kicker: 'iOS 17+ · 17+ 年齡分級 · 端對端加密',
      heroTitle: '寫給熟人的慢信。',
      heroP1: '寫給伴侶或摯友——寫給你本來就認識的人，而不是配對來的陌生人。',
      heroP2: '信使會沿著兩座城市之間的真實距離送信：同城幾個小時，跨國則需要幾天。',
      heroP3: '沒有聊天視窗，沒有已讀回條，寄出的內容只有你們兩個人看得到。',
      comingSoon: '即將登上 App Store',
      heroSupportPrefix: '問題與支援：',
      pricingLabel: '價格說明',
      pricingText: '應用程式免費下載，收信永遠免費。App 內 1 金幣為 $0.49，10 金幣為 $4.90。可選月會員符合資格時首月 $3.99，之後每月 $5.99。',
      faqHeading: '常見問題',
      faq1Q: '錦書誰寄免費嗎？',
      faq1A: '下載免費，收信永遠免費。App 內提供金幣與可選的月會員。',
      faq2Q: '誰可以寄信給我？',
      faq2A: '只有透過邀請碼與你建立往來的人。沒有陌生人請求，也沒有公開動態牆。',
      faq3Q: '其他人看得到我的信嗎？',
      faq3A: '信件正文與照片皆採端對端加密，只有你與收信人能夠閱讀。',
      faq4Q: '什麼是定時送達？',
      faq4A: '你可以指定日期與時間（例如生日），信件就會在該時刻送達。會員可免費使用定時送達；非會員每封定時信使用 1 份「約定時刻」，可用金幣兌換。',
      faq5Q: '在哪些地區提供？',
      faq5A: '於 174 個國家與地區提供，不含中國大陸。支援 iOS 17 或以上版本，年齡分級為 17+。',
      faq6Q: '月會員包含哪些內容？',
      faq6A: '會員有效期間內，郵票、信紙、裝飾與定時送達皆可免費使用。符合資格的新會員享有首月優惠。訂閱將自動續訂，直到你在 App Store 帳號設定中取消。',
      footerSupportPrefix: '支援與聯絡：',
      footerPrivacy: '隱私政策',
      footerTerms: '使用者條款',
      footerSupport: '使用協助',
      footerAllLegal: '全部法律文件',
      footerLocalesTitle: '12 種語言法律與支援頁面',
      screenshotAlt: '錦書誰寄 iOS App 驛站畫面截圖，顯示手繪景緻信紙、信封與底部導覽列'
    },
    'ja': {
      title: 'Detour Post: ゆっくり届く手紙',
      brand: 'Detour Post',
      footerBrand: 'Detour Post: Letters Gone Slow',
      navPrivacy: 'プライバシー',
      navTerms: '利用規約',
      navSupport: 'サポート',
      navAllLegal: 'すべての法的文書',
      kicker: 'iOS 17以降 · 対象年齢 17+ · エンドツーエンド暗号化',
      heroTitle: '知っている人へ、ゆっくり届く手紙。',
      heroP1: '恋人や親しい友人へ——マッチングした見知らぬ人ではなく、すでに知っている人に書く手紙です。',
      heroP2: '配達員が二つの都市の実際の距離を運びます。同じ街なら数時間、海を越えるなら数日かかります。',
      heroP3: 'チャットも既読表示もありません。送った内容を読めるのは、あなたと相手の二人だけです。',
      comingSoon: 'App Store でまもなく公開',
      heroSupportPrefix: 'お問い合わせ・サポート：',
      pricingLabel: '料金',
      pricingText: 'ダウンロードは無料で、手紙の受け取りはいつでも無料です。アプリ内では 1 コイン $0.49、10 コイン $4.90 です。任意の月額メンバーシップは対象となる初回月が $3.99、以降は月額 $5.99 です。',
      faqHeading: 'よくある質問',
      faq1Q: 'Detour Post は無料ですか？',
      faq1A: 'ダウンロードは無料で、手紙の受け取りもいつでも無料です。アプリ内でコインと任意の月額メンバーシップを販売しています。',
      faq2Q: '誰から手紙が届きますか？',
      faq2A: '招待コードですでにつながっている相手だけです。見知らぬ人からのリクエストや公開フィードはありません。',
      faq3Q: '他の人が私の手紙を読むことはできますか？',
      faq3A: '手紙と写真はエンドツーエンドで暗号化されます。読めるのはあなたと宛先の相手だけです。',
      faq4Q: '日時指定配達とは何ですか？',
      faq4A: '誕生日など希望の日時を選ぶと、その時間に手紙が届きます。メンバーは無料で利用できます。メンバーでない場合、1 通につきコインで購入する「約束の時」を 1 つ使います。',
      faq5Q: 'どの地域で利用できますか？',
      faq5A: '中国本土を除く 174 の国と地域で利用できます。対応 OS は iOS 17 以降、年齢制限は 17+ です。',
      faq6Q: 'メンバーシップには何が含まれますか？',
      faq6A: '有効期間中は、切手、便箋、デコレーション、日時指定配達を無料で使えます。対象の新規メンバーには初月割引があります。App Store のアカウント設定で解約するまで自動更新されます。',
      footerSupportPrefix: 'サポート・連絡先：',
      footerPrivacy: 'プライバシーポリシー',
      footerTerms: '利用規約',
      footerSupport: 'サポート',
      footerAllLegal: 'すべての法的文書',
      footerLocalesTitle: '12 言語の法的文書とサポート',
      screenshotAlt: '手描き便箋や封筒が並ぶ Detour Post iOS アプリのステーション画面スクリーンショット'
    },
    'ko': {
      title: 'Detour Post: 천천히 가는 편지',
      brand: 'Detour Post',
      footerBrand: 'Detour Post: Letters Gone Slow',
      navPrivacy: '개인정보',
      navTerms: '이용약관',
      navSupport: '고객 지원',
      navAllLegal: '전체 법적 문서',
      kicker: 'iOS 17 이상 · 17+ · 종단간 암호화',
      heroTitle: '이미 아는 사람에게 보내는 느린 편지.',
      heroP1: '연인이나 가까운 친구에게 써 보세요. 매칭된 낯선 사람이 아니라 이미 알고 있는 사람에게 보내는 편지입니다.',
      heroP2: '배달부가 두 도시 사이의 실제 거리를 따라 편지를 옮깁니다. 같은 도시 안에서는 몇 시간, 바다 건너서는 며칠이 걸립니다.',
      heroP3: '채팅도 읽음 확인도 없으며, 보낸 내용은 두 사람만 읽을 수 있습니다.',
      comingSoon: 'App Store 출시 예정',
      heroSupportPrefix: '문의 및 지원:',
      pricingLabel: '가격 안내',
      pricingText: '앱은 무료로 다운로드할 수 있고, 편지 받기는 언제나 무료입니다. 앱 내에서 1코인은 $0.49, 10코인은 $4.90입니다. 선택형 월간 멤버십은 대상자에 한해 첫 달 $3.99, 이후 월 $5.99입니다.',
      faqHeading: '자주 묻는 질문',
      faq1Q: 'Detour Post는 무료인가요?',
      faq1A: '다운로드는 무료이며 편지를 받는 것도 언제나 무료입니다. 앱 내에서 코인과 선택형 월간 멤버십을 판매합니다.',
      faq2Q: '누가 저에게 편지를 보낼 수 있나요?',
      faq2A: '초대 코드로 이미 연결된 사람만 보낼 수 있습니다. 낯선 사람의 요청이나 공개 피드는 없습니다.',
      faq3Q: '다른 사람이 제 편지를 읽을 수 있나요?',
      faq3A: '편지와 사진은 종단간 암호화됩니다. 오직 본인과 편지를 주고받는 상대방만 읽을 수 있습니다.',
      faq4Q: '예약 배달이 무엇인가요?',
      faq4A: '생일처럼 원하는 날짜와 시간을 고르면 그때 맞춰 편지가 도착합니다. 멤버십 회원은 무료로 이용할 수 있으며, 비회원은 예약 편지 1통마다 코인으로 구매하는 약속 시간 1개를 사용합니다.',
      faq5Q: '어느 지역에서 이용할 수 있나요?',
      faq5A: '중국 본토를 제외한 174개 국가 및 지역에서 이용할 수 있습니다. iOS 17 이상을 지원하며 연령 등급은 17+입니다.',
      faq6Q: '멤버십에는 무엇이 포함되나요?',
      faq6A: '멤버십이 유지되는 동안 우표, 편지지, 장식, 예약 배달을 무료로 사용할 수 있습니다. 대상 신규 회원에게는 첫 달 혜택이 제공되며, App Store 계정 설정에서 해지할 때까지 자동 갱신됩니다.',
      footerSupportPrefix: '지원 및 문의:',
      footerPrivacy: '개인정보 처리방침',
      footerTerms: '이용약관',
      footerSupport: '고객 지원',
      footerAllLegal: '전체 법적 문서',
      footerLocalesTitle: '12개 언어 법적 문서 및 고객 지원',
      screenshotAlt: '손그림 편지지와 봉투가 담긴 Detour Post iOS 앱 스테이션 화면 스크린샷'
    },
    'es': {
      title: 'Detour Post: Letters Gone Slow',
      brand: 'Detour Post',
      footerBrand: 'Detour Post: Letters Gone Slow',
      navPrivacy: 'Privacidad',
      navTerms: 'Términos',
      navSupport: 'Ayuda',
      navAllLegal: 'Todos los documentos legales',
      kicker: 'iOS 17+ · 17+ · Cifrado de extremo a extremo',
      heroTitle: 'Cartas lentas para la gente que conoces.',
      heroP1: 'Escribe a tu pareja o a una amistad cercana: alguien a quien ya conoces, no un desconocido de una app.',
      heroP2: 'Un mensajero lleva tu carta la distancia real entre sus dos ciudades: unas horas dentro de la ciudad o varios días al otro lado del mundo.',
      heroP3: 'No hay chat ni confirmaciones de lectura, y solo ustedes dos pueden leer lo que envían.',
      comingSoon: 'Próximamente en el App Store',
      heroSupportPrefix: 'Dudas o soporte:',
      pricingLabel: 'Precios',
      pricingText: 'La descarga es gratuita y recibir cartas siempre es gratis. En la app, 1 moneda cuesta $0.49 y 10 monedas cuestan $4.90. La membresía mensual opcional cuesta $3.99 el primer mes si cumples los requisitos y luego $5.99 al mes.',
      faqHeading: 'Preguntas frecuentes',
      faq1Q: '¿Detour Post es gratis?',
      faq1A: 'La descarga es gratuita y recibir cartas siempre es gratis. En la app se venden monedas y una membresía mensual opcional.',
      faq2Q: '¿Quién puede enviarme cartas?',
      faq2A: 'Solo las personas con las que ya te conectaste usando un código de invitación. No hay solicitudes de desconocidos ni muro público.',
      faq3Q: '¿Alguien más puede leer mis cartas?',
      faq3A: 'Las cartas y fotos tienen cifrado de extremo a extremo. Solo tú y la persona a la que escribes pueden leerlas.',
      faq4Q: '¿Qué es la entrega programada?',
      faq4A: 'Eliges una fecha y una hora, como un cumpleaños, y la carta llega en ese momento. Con membresía es gratis; sin membresía, cada carta programada usa una Hora acordada, que compras con monedas.',
      faq5Q: '¿Dónde está disponible?',
      faq5A: 'En 174 países y regiones, sin incluir China continental. Requiere iOS 17 o posterior y la clasificación por edad es 17+.',
      faq6Q: '¿Qué incluye la membresía?',
      faq6A: 'Mientras esté activa, los sellos, el papel de carta, las decoraciones y la entrega programada son gratuitos. Los nuevos miembros elegibles obtienen una oferta de primer mes. Se renueva automáticamente hasta que la canceles en la configuración de tu cuenta del App Store.',
      footerSupportPrefix: 'Soporte y contacto:',
      footerPrivacy: 'Política de privacidad',
      footerTerms: 'Términos de servicio',
      footerSupport: 'Ayuda',
      footerAllLegal: 'Todos los documentos legales',
      footerLocalesTitle: 'Documentos legales y ayuda en 12 idiomas',
      screenshotAlt: 'Captura de la pantalla Estación de Detour Post en iOS con papel de carta ilustrado y sobres'
    },
    'de': {
      title: 'Detour Post: Letters Gone Slow',
      brand: 'Detour Post',
      footerBrand: 'Detour Post: Letters Gone Slow',
      navPrivacy: 'Datenschutz',
      navTerms: 'Bedingungen',
      navSupport: 'Hilfe',
      navAllLegal: 'Alle rechtlichen Hinweise',
      kicker: 'iOS 17+ · Ab 17+ · Ende-zu-Ende-verschlüsselt',
      heroTitle: 'Langsame Briefe für Menschen, die du kennst.',
      heroP1: 'Schreib deiner Partnerin, deinem Partner oder engen Freunden – Menschen, die du bereits kennst, nicht zufälligen Fremden.',
      heroP2: 'Ein Bote trägt deinen Brief über die echte Entfernung zwischen euren beiden Städten: ein paar Stunden durch die Stadt oder mehrere Tage um die Welt.',
      heroP3: 'Es gibt keinen Chat, keine Lesebestätigungen, und nur ihr beide könnt lesen, was ihr schickt.',
      comingSoon: 'Bald im App Store',
      heroSupportPrefix: 'Fragen oder Support:',
      pricingLabel: 'Preise',
      pricingText: 'Der Download ist kostenlos und das Empfangen von Briefen ist immer kostenlos. In der App kostet 1 Münze $0.49 und 10 Münzen kosten $4.90. Eine optionale Monatsmitgliedschaft kostet im ersten Monat $3.99 (sofern berechtigt), danach $5.99 pro Monat.',
      faqHeading: 'Häufige Fragen',
      faq1Q: 'Ist Detour Post kostenlos?',
      faq1A: 'Der Download ist kostenlos und das Empfangen von Briefen bleibt immer kostenlos. In der App sind Münzen und eine optionale Monatsmitgliedschaft erhältlich.',
      faq2Q: 'Wer kann mir Briefe schicken?',
      faq2A: 'Nur Personen, mit denen du dich bereits per Einladungscode verbunden hast. Es gibt keine Anfragen von Fremden und keinen öffentlichen Feed.',
      faq3Q: 'Kann sonst jemand meine Briefe lesen?',
      faq3A: 'Briefe und Fotos sind Ende-zu-Ende-verschlüsselt. Nur du und die Person, der du schreibst, können sie lesen.',
      faq4Q: 'Was ist die Terminzustellung?',
      faq4A: 'Du wählst Datum und Uhrzeit, etwa einen Geburtstag, und der Brief kommt genau dann an. Für Mitglieder ist die Terminzustellung kostenlos. Ohne Mitgliedschaft benötigt jeder Terminbrief einen Termin, den du mit Münzen kaufst.',
      faq5Q: 'Wo ist die App verfügbar?',
      faq5A: 'In 174 Ländern und Regionen, ohne Festlandchina. Sie erfordert iOS 17 oder neuer und hat die Altersfreigabe 17+.',
      faq6Q: 'Was beinhaltet die Mitgliedschaft?',
      faq6A: 'Solange sie aktiv ist, sind Briefmarken, Briefpapier, Dekorationen und die Terminzustellung kostenlos nutzbar. Berechtigte neue Mitglieder erhalten ein Angebot für den ersten Monat. Das Abo verlängert sich automatisch, bis du es in den App Store-Kontoeinstellungen kündigst.',
      footerSupportPrefix: 'Support & Kontakt:',
      footerPrivacy: 'Datenschutzerklärung',
      footerTerms: 'Nutzungsbedingungen',
      footerSupport: 'Hilfe',
      footerAllLegal: 'Alle rechtlichen Hinweise',
      footerLocalesTitle: 'Rechtliches & Hilfe in 12 Sprachen',
      screenshotAlt: 'Screenshot der Station-Ansicht von Detour Post auf iOS mit illustriertem Briefpapier und Umschlägen'
    },
    'fr': {
      title: 'Detour Post: Letters Gone Slow',
      brand: 'Detour Post',
      footerBrand: 'Detour Post: Letters Gone Slow',
      navPrivacy: 'Confidentialité',
      navTerms: 'Conditions',
      navSupport: 'Aide',
      navAllLegal: 'Tous les documents légaux',
      kicker: 'iOS 17+ · 17+ · Chiffrement de bout en bout',
      heroTitle: 'Des lettres lentes pour les gens que vous connaissez.',
      heroP1: 'Écrivez à votre partenaire ou à un proche — quelqu’un que vous connaissez déjà, pas un inconnu rencontré par hasard.',
      heroP2: 'Un messager porte votre lettre sur la distance réelle entre vos deux villes : quelques heures en ville, ou plusieurs jours à travers le monde.',
      heroP3: 'Pas de messagerie instantanée, pas d’accusé de lecture, et vous deux seuls pouvez lire ce que vous envoyez.',
      comingSoon: 'Bientôt sur l’App Store',
      heroSupportPrefix: 'Questions ou assistance :',
      pricingLabel: 'Tarifs',
      pricingText: 'Le téléchargement est gratuit et recevoir des lettres est toujours gratuit. Dans l’app, 1 pièce coûte $0.49 et 10 pièces coûtent $4.90. Un abonnement mensuel facultatif est à $3.99 le premier mois si vous êtes éligible, puis $5.99 par mois.',
      faqHeading: 'Questions',
      faq1Q: 'Detour Post est-elle gratuite ?',
      faq1A: 'Le téléchargement est gratuit et recevoir des lettres est toujours gratuit. Des pièces et un abonnement mensuel facultatif sont proposés dans l’app.',
      faq2Q: 'Qui peut m’envoyer des lettres ?',
      faq2A: 'Uniquement les personnes avec lesquelles vous vous êtes déjà connecté à l’aide d’un code d’invitation. Il n’y a aucune demande d’inconnus ni fil public.',
      faq3Q: 'Quelqu’un d’autre peut-il lire mes lettres ?',
      faq3A: 'Les lettres et les photos sont chiffrées de bout en bout. Seuls vous et votre destinataire pouvez les lire.',
      faq4Q: 'Qu’est-ce que la livraison programmée ?',
      faq4A: 'Vous choisissez une date et une heure, par exemple un anniversaire, et la lettre arrive à ce moment-là. Elle est gratuite pour les membres. Sans abonnement, chaque lettre programmée utilise une Heure prévue, achetée avec des pièces.',
      faq5Q: 'Où l’app est-elle disponible ?',
      faq5A: 'Dans 174 pays et régions, hors Chine continentale. Elle nécessite iOS 17 ou ultérieur et est classée 17+.',
      faq6Q: 'Que comprend l’abonnement ?',
      faq6A: 'Tant qu’il est actif, les timbres, le papier à lettres, les décorations et la livraison programmée sont gratuits. Les nouveaux membres éligibles bénéficient d’une offre pour le premier mois. L’abonnement se renouvelle automatiquement jusqu’à résiliation dans les réglages de votre compte App Store.',
      footerSupportPrefix: 'Assistance et contact :',
      footerPrivacy: 'Politique de confidentialité',
      footerTerms: 'Conditions d’utilisation',
      footerSupport: 'Aide',
      footerAllLegal: 'Tous les documents légaux',
      footerLocalesTitle: 'Mentions légales et aide en 12 langues',
      screenshotAlt: 'Capture d’écran de l’onglet Station de l’app iOS Detour Post montrant des papiers à lettres illustrés et des enveloppes'
    },
    'pt-BR': {
      title: 'Detour Post: Letters Gone Slow',
      brand: 'Detour Post',
      footerBrand: 'Detour Post: Letters Gone Slow',
      navPrivacy: 'Privacidade',
      navTerms: 'Termos',
      navSupport: 'Ajuda',
      navAllLegal: 'Todos os documentos legais',
      kicker: 'iOS 17+ · 17+ · Criptografia de ponta a ponta',
      heroTitle: 'Cartas lentas para quem você já conhece.',
      heroP1: 'Escreva para seu par ou para uma amizade próxima — alguém que você já conhece, não um desconhecido.',
      heroP2: 'Um mensageiro leva sua carta pela distância real entre as duas cidades: algumas horas na mesma cidade ou vários dias pelo mundo.',
      heroP3: 'Não há chat nem confirmação de leitura, e só vocês dois podem ler o que enviam.',
      comingSoon: 'Em breve na App Store',
      heroSupportPrefix: 'Dúvidas ou suporte:',
      pricingLabel: 'Preços',
      pricingText: 'O download é gratuito e receber cartas é sempre grátis. No app, 1 moeda custa $0.49 e 10 moedas custam $4.90. A assinatura mensal opcional custa $3.99 no primeiro mês para quem for elegível e depois $5.99 por mês.',
      faqHeading: 'Perguntas frequentes',
      faq1Q: 'O Detour Post é gratuito?',
      faq1A: 'O download é gratuito e receber cartas é sempre grátis. Moedas e uma assinatura mensal opcional são vendidas no app.',
      faq2Q: 'Quem pode me enviar cartas?',
      faq2A: 'Apenas pessoas com quem você já se conectou usando um código de convite. Não há pedidos de desconhecidos nem feed público.',
      faq3Q: 'Outra pessoa pode ler minhas cartas?',
      faq3A: 'Cartas e fotos são criptografadas de ponta a ponta. Só você e a pessoa para quem você escreve podem lê-las.',
      faq4Q: 'O que é a entrega programada?',
      faq4A: 'Você escolhe uma data e um horário, como um aniversário, e a carta chega naquele momento. Assinantes usam grátis. Sem assinatura, cada carta programada consome uma Hora marcada, adquirida com moedas.',
      faq5Q: 'Onde está disponível?',
      faq5A: 'Em 174 países e regiões, sem incluir a China continental. Requer iOS 17 ou posterior e a classificação indicativa é 17+.',
      faq6Q: 'O que a assinatura inclui?',
      faq6A: 'Enquanto estiver ativa, selos, papéis de carta, decorações e entrega programada são gratuitos. Novos assinantes elegíveis recebem oferta no primeiro mês. A renovação é automática até você cancelar nos ajustes da sua conta da App Store.',
      footerSupportPrefix: 'Suporte e contato:',
      footerPrivacy: 'Política de Privacidade',
      footerTerms: 'Termos de Serviço',
      footerSupport: 'Ajuda',
      footerAllLegal: 'Todos os documentos legais',
      footerLocalesTitle: 'Documentos legais e ajuda em 12 idiomas',
      screenshotAlt: 'Captura da tela Estação do app Detour Post para iOS com papéis de carta ilustrados e envelopes'
    },
    'th': {
      title: 'Detour Post: Letters Gone Slow',
      brand: 'Detour Post',
      footerBrand: 'Detour Post: Letters Gone Slow',
      navPrivacy: 'ความเป็นส่วนตัว',
      navTerms: 'ข้อกำหนด',
      navSupport: 'ช่วยเหลือ',
      navAllLegal: 'เอกสารกฎหมายทั้งหมด',
      kicker: 'iOS 17+ · อายุ 17+ · เข้ารหัสจากต้นทางถึงปลายทาง',
      heroTitle: 'จดหมายช้า ๆ สำหรับคนที่คุณรู้จักอยู่แล้ว',
      heroP1: 'เขียนถึงคนรักหรือเพื่อนสนิท — คนที่คุณรู้จักจริง ๆ ไม่ใช่คนแปลกหน้าที่สุ่มจับคู่มา',
      heroP2: 'บุรุษไปรษณีย์จะนำจดหมายเดินทางตามระยะทางจริงระหว่างสองเมือง ใช้เวลาไม่กี่ชั่วโมงในเมืองเดียวกัน หรือหลายวันข้ามโลก',
      heroP3: 'ไม่มีแชท ไม่มีการแจ้งว่าอ่านแล้ว และมีเพียงคุณสองคนเท่านั้นที่อ่านสิ่งที่ส่งได้',
      comingSoon: 'เร็ว ๆ นี้บน App Store',
      heroSupportPrefix: 'คำถามหรือติดต่อฝ่ายช่วยเหลือ:',
      pricingLabel: 'ราคา',
      pricingText: 'ดาวน์โหลดฟรี และรับจดหมายฟรีเสมอ ในแอป 1 เหรียญราคา $0.49 และ 10 เหรียญราคา $4.90 สมาชิกรายเดือนแบบเลือกสมัครราคา $3.99 ในเดือนแรกหากมีสิทธิ์ จากนั้น $5.99 ต่อเดือน',
      faqHeading: 'คำถามที่พบบ่อย',
      faq1Q: 'Detour Post ฟรีหรือไม่?',
      faq1A: 'ดาวน์โหลดฟรี และรับจดหมายฟรีเสมอ มีเหรียญและสมาชิกรายเดือนแบบเลือกสมัครจำหน่ายในแอป',
      faq2Q: 'ใครส่งจดหมายถึงฉันได้บ้าง?',
      faq2A: 'เฉพาะคนที่คุณเชื่อมต่อด้วยรหัสเชิญไว้แล้วเท่านั้น ไม่มีคำขอจากคนแปลกหน้าและไม่มีฟีดสาธารณะ',
      faq3Q: 'คนอื่นอ่านจดหมายของฉันได้ไหม?',
      faq3A: 'จดหมายและรูปภาพถูกเข้ารหัสจากต้นทางถึงปลายทาง มีเพียงคุณและผู้รับเท่านั้นที่อ่านได้',
      faq4Q: 'การจัดส่งตามเวลาคืออะไร?',
      faq4A: 'คุณเลือกวันและเวลา เช่น วันเกิด แล้วจดหมายจะไปถึงในเวลานั้น สมาชิกใช้งานได้ฟรี หากไม่ได้เป็นสมาชิก จดหมายตามเวลาแต่ละฉบับใช้เวลานัดหมาย 1 สิทธิ์ ซึ่งซื้อด้วยเหรียญได้',
      faq5Q: 'เปิดให้บริการที่ไหนบ้าง?',
      faq5A: 'ใน 174 ประเทศและภูมิภาค ไม่รวมจีนแผ่นดินใหญ่ รองรับ iOS 17 ขึ้นไป และจัดเรตอายุ 17+',
      faq6Q: 'สมาชิกรายเดือนรวมอะไรบ้าง?',
      faq6A: 'ตลอดระยะเวลาที่เป็นสมาชิก สามารถใช้แสตมป์ กระดาษจดหมาย ของตกแต่ง และการจัดส่งตามเวลาได้ฟรี สมาชิกใหม่ที่มีสิทธิ์จะได้รับข้อเสนอเดือนแรก โดยระบบจะต่ออายุอัตโนมัติจนกว่าคุณจะยกเลิกในการตั้งค่าบัญชี App Store',
      footerSupportPrefix: 'ติดต่อและช่วยเหลือ:',
      footerPrivacy: 'นโยบายความเป็นส่วนตัว',
      footerTerms: 'ข้อกำหนดในการให้บริการ',
      footerSupport: 'ขอความช่วยเหลือ',
      footerAllLegal: 'เอกสารกฎหมายทั้งหมด',
      footerLocalesTitle: 'เอกสารกฎหมายและหน้าช่วยเหลือ 12 ภาษา',
      screenshotAlt: 'ภาพหน้าจอแท็บสถานีของแอป Detour Post บน iOS แสดงกระดาษจดหมายภาพวาดและซองจดหมาย'
    },
    'id': {
      title: 'Detour Post: Letters Gone Slow',
      brand: 'Detour Post',
      footerBrand: 'Detour Post: Letters Gone Slow',
      navPrivacy: 'Privasi',
      navTerms: 'Ketentuan',
      navSupport: 'Bantuan',
      navAllLegal: 'Semua dokumen hukum',
      kicker: 'iOS 17+ · Usia 17+ · Enkripsi Ujung-ke-Ujung',
      heroTitle: 'Surat pelan untuk orang yang sudah kamu kenal.',
      heroP1: 'Tulis untuk pasangan atau sahabat — seseorang yang memang kamu kenal, bukan orang asing hasil pencocokan.',
      heroP2: 'Kurir membawa suratmu menempuh jarak nyata antara dua kota: beberapa jam dalam kota, atau beberapa hari melintasi dunia.',
      heroP3: 'Tidak ada obrolan, tidak ada tanda dibaca, dan hanya kalian berdua yang bisa membaca isinya.',
      comingSoon: 'Segera hadir di App Store',
      heroSupportPrefix: 'Pertanyaan atau bantuan:',
      pricingLabel: 'Harga',
      pricingText: 'Gratis diunduh, dan menerima surat selalu gratis. Di dalam aplikasi, 1 koin seharga $0.49 dan 10 koin $4.90. Keanggotaan bulanan opsional seharga $3.99 untuk bulan pertama jika memenuhi syarat, lalu $5.99 per bulan.',
      faqHeading: 'Pertanyaan',
      faq1Q: 'Apakah Detour Post gratis?',
      faq1A: 'Gratis diunduh, dan menerima surat selalu gratis. Koin dan keanggotaan bulanan opsional tersedia di dalam aplikasi.',
      faq2Q: 'Siapa yang bisa mengirim surat kepadaku?',
      faq2A: 'Hanya orang yang sudah terhubung denganmu lewat kode undangan. Tidak ada permintaan dari orang asing dan tidak ada umpan publik.',
      faq3Q: 'Apakah orang lain bisa membaca suratku?',
      faq3A: 'Surat dan foto terenkripsi ujung-ke-ujung. Hanya kamu dan orang yang kamu kirimi surat yang bisa membacanya.',
      faq4Q: 'Apa itu pengiriman terjadwal?',
      faq4A: 'Kamu memilih tanggal dan waktu, misalnya hari ulang tahun, lalu surat tiba tepat saat itu. Anggota mendapatkannya gratis. Tanpa keanggotaan, tiap surat terjadwal memakai satu Waktu Janji yang dibeli dengan koin.',
      faq5Q: 'Di mana aplikasi ini tersedia?',
      faq5A: 'Di 174 negara dan wilayah, tidak termasuk Tiongkok daratan. Untuk iOS 17 atau lebih baru, dengan rating usia 17+.',
      faq6Q: 'Apa saja yang termasuk dalam keanggotaan?',
      faq6A: 'Selama aktif, prangko, kertas surat, dekorasi, dan pengiriman terjadwal gratis digunakan. Anggota baru yang memenuhi syarat mendapat penawaran bulan pertama. Langganan diperpanjang otomatis hingga kamu membatalkannya di pengaturan akun App Store.',
      footerSupportPrefix: 'Bantuan & kontak:',
      footerPrivacy: 'Kebijakan Privasi',
      footerTerms: 'Syarat dan Ketentuan',
      footerSupport: 'Bantuan',
      footerAllLegal: 'Semua dokumen hukum',
      footerLocalesTitle: 'Dokumen Hukum & Bantuan dalam 12 Bahasa',
      screenshotAlt: 'Tangkapan layar menu Stasiun aplikasi iOS Detour Post dengan kertas surat ilustrasi dan amplop'
    },
    'ru': {
      title: 'Detour Post: Letters Gone Slow',
      brand: 'Detour Post',
      footerBrand: 'Detour Post: Letters Gone Slow',
      navPrivacy: 'Приватность',
      navTerms: 'Условия',
      navSupport: 'Помощь',
      navAllLegal: 'Все правовые документы',
      kicker: 'iOS 17+ · 17+ · Сквозное шифрование',
      heroTitle: 'Неспешные письма для тех, кого вы знаете.',
      heroP1: 'Пишите близкому человеку или другу — тому, кого вы уже знаете, а не случайному незнакомцу.',
      heroP2: 'Курьер несёт письмо реальное расстояние между вашими городами: несколько часов по городу или несколько дней через мир.',
      heroP3: 'Здесь нет чата и отметок о прочтении, а прочесть отправленное можете только вы двое.',
      comingSoon: 'Скоро в App Store',
      heroSupportPrefix: 'Вопросы и поддержка:',
      pricingLabel: 'Цены',
      pricingText: 'Приложение скачивается бесплатно, и получение писем всегда бесплатно. Внутри приложения 1 монета стоит $0.49, а 10 монет — $4.90. Дополнительная месячная подписка стоит $3.99 за первый месяц при наличии права на предложение, затем $5.99 в месяц.',
      faqHeading: 'Вопросы',
      faq1Q: 'Detour Post бесплатное?',
      faq1A: 'Скачивание бесплатно, и получение писем всегда бесплатно. В приложении продаются монеты и дополнительная месячная подписка.',
      faq2Q: 'Кто может писать мне письма?',
      faq2A: 'Только люди, с которыми вы уже связались по коду приглашения. Запросов от незнакомцев и публичной ленты нет.',
      faq3Q: 'Может ли кто-то ещё прочитать мои письма?',
      faq3A: 'Письма и фотографии защищены сквозным шифрованием. Прочитать их можете только вы и адресат.',
      faq4Q: 'Что такое отложенная доставка?',
      faq4A: 'Вы выбираете дату и время, например день рождения, и письмо приходит ровно тогда. С подпиской это бесплатно. Без подписки на каждое такое письмо тратится одно «Назначенное время», которое покупается за монеты.',
      faq5Q: 'Где доступно приложение?',
      faq5A: 'В 174 странах и регионах, за исключением материкового Китая. Требуется iOS 17 или новее, возрастной рейтинг — 17+.',
      faq6Q: 'Что входит в подписку?',
      faq6A: 'Пока она активна, марки, бумага для писем, украшения и отложенная доставка бесплатны. Для подходящих новых подписчиков действует предложение на первый месяц. Подписка продлевается автоматически, пока вы не отмените её в настройках учётной записи App Store.',
      footerSupportPrefix: 'Поддержка и связь:',
      footerPrivacy: 'Политика конфиденциальности',
      footerTerms: 'Условия обслуживания',
      footerSupport: 'Помощь',
      footerAllLegal: 'Все правовые документы',
      footerLocalesTitle: 'Правовые документы и помощь на 12 языках',
      screenshotAlt: 'Снимок экрана раздела «Станция» iOS-приложения Detour Post с иллюстрированной бумагой для писем и конвертами'
    }
  };

  function validCode(code) {
    return Object.prototype.hasOwnProperty.call(COPY, code) ? code : null;
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = validCode(params.get('lang'));
      if (fromQuery) return fromQuery;
    } catch (e) {}
    try {
      var saved = validCode(window.localStorage.getItem('detour_landing_lang'));
      if (saved) return saved;
    } catch (e) {}
    return 'en';
  }

  function applyLang(code, persist) {
    var lang = validCode(code) || 'en';
    var dict = COPY[lang];

    document.documentElement.lang = lang;
    document.title = dict.title;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        nodes[i].textContent = dict[key];
      }
    }

    var shot = document.getElementById('hero-app-screenshot');
    if (shot && dict.screenshotAlt) {
      shot.alt = dict.screenshotAlt;
    }

    // Update top & footer primary Privacy / Terms / Support links to match active language
    var linkGroups = [
      ['a[data-doc-type="privacy"]', 'privacy-' + lang + '.html'],
      ['a[data-doc-type="terms"]', 'terms-' + lang + '.html'],
      ['a[data-doc-type="support"]', 'support-' + lang + '.html']
    ];
    for (var g = 0; g < linkGroups.length; g++) {
      var els = document.querySelectorAll(linkGroups[g][0]);
      for (var j = 0; j < els.length; j++) {
        els[j].setAttribute('href', linkGroups[g][1]);
      }
    }

    // Update switcher button label & active option checkmark
    var currentLabel = document.getElementById('current-lang-label');
    var info = SUPPORTED.find(function (item) { return item.code === lang; });
    if (currentLabel && info) {
      currentLabel.textContent = info.label;
    }

    var buttons = document.querySelectorAll('.lang-option');
    for (var k = 0; k < buttons.length; k++) {
      var isSelected = buttons[k].getAttribute('data-lang') === lang;
      buttons[k].setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      if (isSelected) {
        buttons[k].classList.add('is-active');
      } else {
        buttons[k].classList.remove('is-active');
      }
    }

    if (persist) {
      try {
        window.localStorage.setItem('detour_landing_lang', lang);
      } catch (e) {}
      try {
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
          var url = new URL(window.location.href);
          if (lang === 'en') {
            url.searchParams.delete('lang');
          } else {
            url.searchParams.set('lang', lang);
          }
          window.history.replaceState(null, '', url.toString());
        }
      } catch (e) {}
    }
  }

  var menu = document.getElementById('lang-menu');
  var optionButtons = document.querySelectorAll('.lang-option');

  for (var idx = 0; idx < optionButtons.length; idx++) {
    optionButtons[idx].addEventListener('click', function () {
      var chosen = this.getAttribute('data-lang');
      applyLang(chosen, true);
      if (menu) menu.open = false;
    });
  }

  if (menu) {
    document.addEventListener('click', function (e) {
      if (menu.open && !menu.contains(e.target)) {
        menu.open = false;
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
      }
    });
  }

  var initial = detectInitialLang();
  if (initial !== 'en') {
    applyLang(initial, false);
  }
})();
