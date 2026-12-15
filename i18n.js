const MAIL = "alarmraid.support@gmail.com";
const I18N = {
ja: {
  name: "日本語",
  title: "Alarm Raid サポート",
  tagline: "止めても、ミッションを解くまで鳴り続ける目覚まし。",
  aboutH: "Alarm Raidとは",
  about: "動き回るテンキーで暗証番号を入力し、スマホを激しく振り続けると解除できる目覚ましアプリです。ロック画面で「停止」を押しても、ミッションを完了するまで2分ごとに追撃アラームが鳴ります。",
  feats: ["難易度は5段階（イージー〜地獄）。振る時間は10〜60秒", "アラーム音6種・ミッション中の曲4種から選べる", "毎日・平日・祝日を除く平日・曜日指定・日付指定", "仮眠タイマー", "アカウント登録・広告・サブスクなし"],
  faqH: "よくある質問",
  faq: [
    ["アラームが鳴りません", "iPhoneの「設定」→「アプリ」→「Alarm Raid」で「アラーム」をオンにしてください。オフのままだとアラームを予約できません。"],
    ["「停止」を押したのにまた鳴ります", "仕様です。アプリを開いてミッションを完了すると、その回の追撃アラームはすべて止まります。"],
    ["祝日はどうやって判定していますか", "日本の祝日を端末内で計算しています。カレンダーへのアクセスを許可した場合は、カレンダーの祝日も参考にします。外部には送信しません。"],
    ["アラームを一時的に止めたい", "ホームのアラーム一覧にあるスイッチをオフにしてください。オンに戻すと次の時刻から再び予約されます。"],
    ["どんな音が鳴りますか", "標準のアラーム音は、深い眠りからでも起きやすいとされる低めの音（520Hz）です。アプリを開くと、ミッションをクリアするまで曲が流れ続けます。どちらもアラームごとに変更できます。"],
    ["機種変更したらアラームは引き継がれますか", "アラームは端末内にのみ保存されるため、新しい端末で設定し直してください。"]
  ],
  contactH: "お問い合わせ",
  contact: "不具合やご要望は、下記のメールアドレスまでお送りください。iPhoneの機種とiOSのバージョンを書いていただけると助かります。",
  privacy: "プライバシーポリシー",
  support: "サポート",
  pDate: "制定日：2026年12月15日",
  p: [
    ["1. 収集する情報", "Alarm Raid（以下「本アプリ」）は、個人情報や利用状況のデータを収集しません。アカウント登録はなく、外部サーバーとの通信も行いません。"],
    ["2. 端末内に保存する情報", "アラームの時刻・繰り返し・難易度・音などの設定は、お使いの端末内にのみ保存されます。本アプリを削除すると、これらのデータも削除されます。"],
    ["3. アラーム（AlarmKit）", "設定した時刻にアラームを鳴らすため、iOSのアラーム機能を利用します。アラームの情報はiOSによって端末内で管理されます。"],
    ["4. モーションセンサー", "「振る」ミッションのために、端末の加速度センサーを使います。データはその場の判定にだけ使い、保存や送信はしません。"],
    ["5. カレンダー", "「祝日を除く」設定を使う場合に限り、祝日を判定するためにカレンダーへのアクセスを求めることがあります。読み取るのは祝日のカレンダーだけで、保存や外部への送信は行いません。"],
    ["6. 第三者への提供・広告・解析", "本アプリは広告や解析ツールを含まず、情報を第三者に提供することはありません。"],
    ["7. 改定", "本ポリシーを改定する場合は、このページでお知らせします。"],
    ["8. お問い合わせ", ""]
  ]
},
en: {
  name: "English",
  title: "Alarm Raid Support",
  tagline: "The alarm that keeps ringing until you complete the mission.",
  aboutH: "About",
  about: "Alarm Raid is a wake-up alarm you turn off by entering a code on a keypad whose keys move around, then shaking your phone hard. Even if you tap Stop on the Lock Screen, follow-up alarms ring every 2 minutes until you finish the mission.",
  feats: ["5 difficulty levels (Easy to Hell), shaking for 10–60 seconds", "Choose from 6 alarm sounds and 4 mission tracks", "Daily, weekdays, weekdays excluding Japanese holidays, custom days, or a specific date", "Nap timer", "No account, no ads, no subscription"],
  faqH: "FAQ",
  faq: [
    ["My alarm doesn't ring", "Open Settings → Apps → Alarm Raid and turn on Alarms. The app can't schedule alarms while this is off."],
    ["It rings again after I tap Stop", "That's by design. Open the app and complete the mission to cancel all follow-up alarms for that wake-up."],
    ["How are holidays detected?", "Japanese public holidays are calculated on your device. If you allow calendar access, holiday calendars are also checked. Nothing is sent off your device."],
    ["How do I pause an alarm?", "Turn off the switch next to it in the alarm list on the home screen. Turn it back on to schedule it again from the next time."],
    ["What does it sound like?", "The default alarm uses a low 520 Hz tone, which research found wakes people from deep sleep more reliably. Once you open the app, music plays until you clear the mission. Both can be changed per alarm."],
    ["Will my alarms move to a new iPhone?", "Alarms are stored only on your device, so please set them up again on the new one."]
  ],
  contactH: "Contact",
  contact: "For bug reports or requests, email us. Including your iPhone model and iOS version helps a lot.",
  privacy: "Privacy Policy",
  support: "Support",
  pDate: "Effective date: December 15, 2026",
  p: [
    ["1. Information we collect", "Alarm Raid (“the App”) does not collect any personal information or usage data. There is no account, and the App does not communicate with any external server."],
    ["2. Data stored on your device", "Your alarm settings (time, repeat, difficulty, sound, etc.) are stored only on your device and are deleted when you delete the App."],
    ["3. Alarms (AlarmKit)", "The App uses the iOS alarm feature to ring at the times you set. Alarm information is managed on your device by iOS."],
    ["4. Motion sensor", "The App uses the accelerometer for the shake mission. The data is used only for that moment's check and is never stored or sent."],
    ["5. Calendar", "Only if you use the “skip holidays” option, the App may ask for calendar access to detect public holidays. It reads holiday calendars only and never stores or transmits them."],
    ["6. Third parties, ads and analytics", "The App contains no ads or analytics and shares no information with third parties."],
    ["7. Changes", "Any changes to this policy will be posted on this page."],
    ["8. Contact", ""]
  ]
},
zh: {
  name: "简体中文",
  title: "Alarm Raid 支持",
  tagline: "即使按下停止，也会一直响到你完成任务的闹钟。",
  aboutH: "关于 Alarm Raid",
  about: "Alarm Raid 是一款闹钟应用：在按键四处移动的键盘上输入密码，再用力摇晃手机才能关闭。即使在锁定屏幕上点了“停止”，在完成任务之前也会每 2 分钟再次响起。",
  feats: ["5 个难度（简单〜地狱），需摇晃 10〜60 秒", "可从 6 种闹钟铃声和 4 首任务音乐中选择", "每天、工作日、排除日本节假日的工作日、指定星期或日期", "小睡计时器", "无需注册账号，无广告，无订阅"],
  faqH: "常见问题",
  faq: [
    ["闹钟不响", "请打开 iPhone 的“设置”→“App”→“Alarm Raid”，开启“闹钟”。关闭时无法设定闹钟。"],
    ["按了“停止”还会再响", "这是设计如此。打开应用并完成任务后，本次的追加闹钟会全部停止。"],
    ["如何判断节假日？", "在设备上计算日本的法定节假日。如果允许访问日历，也会参考日历中的节假日。不会发送到设备以外。"],
    ["想暂时关闭某个闹钟", "在主页的闹钟列表中关闭对应的开关。重新打开后会从下一次时间开始再次设定。"],
    ["会响什么声音？", "默认闹钟使用较低的 520Hz 声音，研究表明它更容易把人从深度睡眠中唤醒。打开应用后，音乐会一直播放到完成任务。两者都可以按闹钟分别更改。"],
    ["换手机后闹钟会迁移吗？", "闹钟只保存在设备上，请在新设备上重新设置。"]
  ],
  contactH: "联系我们",
  contact: "如有问题或建议，请发送邮件至以下地址。注明 iPhone 机型和 iOS 版本会很有帮助。",
  privacy: "隐私政策",
  support: "支持",
  pDate: "生效日期：2026年12月15日",
  p: [
    ["1. 收集的信息", "Alarm Raid（以下简称“本应用”）不收集任何个人信息或使用数据。无需注册账号，也不与任何外部服务器通信。"],
    ["2. 保存在设备上的信息", "闹钟的时间、重复、难度、声音等设置仅保存在你的设备上，删除本应用时这些数据也会被删除。"],
    ["3. 闹钟（AlarmKit）", "本应用使用 iOS 的闹钟功能在设定时间响铃。闹钟信息由 iOS 在设备上管理。"],
    ["4. 运动传感器", "为“摇晃”任务使用设备的加速度传感器。数据仅用于当时的判定，不会保存或发送。"],
    ["5. 日历", "仅在使用“排除节假日”设置时，可能会请求访问日历以判断节假日。只读取节假日日历，不会保存或发送。"],
    ["6. 第三方、广告和分析", "本应用不含广告或分析工具，也不会向第三方提供任何信息。"],
    ["7. 修订", "如修订本政策，将在本页面公布。"],
    ["8. 联系我们", ""]
  ]
},
ko: {
  name: "한국어",
  title: "Alarm Raid 지원",
  tagline: "멈춰도 미션을 완료할 때까지 계속 울리는 알람.",
  aboutH: "Alarm Raid 소개",
  about: "Alarm Raid는 움직이는 키패드로 비밀번호를 입력하고 휴대폰을 세게 흔들어야 끌 수 있는 알람 앱입니다. 잠금 화면에서 '정지'를 눌러도 미션을 완료할 때까지 2분마다 다시 울립니다.",
  feats: ["5단계 난이도(이지~지옥), 10~60초 흔들기", "알람 소리 6종, 미션 중 음악 4종 중 선택", "매일, 평일, 일본 공휴일 제외 평일, 요일 지정, 날짜 지정", "낮잠 타이머", "계정 가입, 광고, 구독 없음"],
  faqH: "자주 묻는 질문",
  faq: [
    ["알람이 울리지 않아요", "iPhone의 '설정' → '앱' → 'Alarm Raid'에서 '알람'을 켜 주세요. 꺼져 있으면 알람을 예약할 수 없습니다."],
    ["'정지'를 눌렀는데 또 울려요", "의도된 동작입니다. 앱을 열고 미션을 완료하면 그 회차의 추가 알람이 모두 멈춥니다."],
    ["공휴일은 어떻게 판단하나요?", "일본 공휴일을 기기에서 계산합니다. 캘린더 접근을 허용하면 캘린더의 공휴일도 참고합니다. 외부로 전송하지 않습니다."],
    ["알람을 잠시 끄고 싶어요", "홈의 알람 목록에서 스위치를 끄세요. 다시 켜면 다음 시간부터 예약됩니다."],
    ["어떤 소리가 나나요?", "기본 알람은 깊은 잠에서도 깨기 쉽다고 알려진 낮은 520Hz 소리입니다. 앱을 열면 미션을 완료할 때까지 음악이 계속 재생됩니다. 둘 다 알람마다 바꿀 수 있습니다."],
    ["기기를 바꾸면 알람이 옮겨지나요?", "알람은 기기에만 저장되므로 새 기기에서 다시 설정해 주세요."]
  ],
  contactH: "문의",
  contact: "버그나 요청 사항은 아래 이메일로 보내 주세요. iPhone 모델과 iOS 버전을 적어 주시면 큰 도움이 됩니다.",
  privacy: "개인정보 처리방침",
  support: "지원",
  pDate: "시행일: 2026년 12월 15일",
  p: [
    ["1. 수집하는 정보", "Alarm Raid(이하 '본 앱')는 개인정보나 이용 데이터를 수집하지 않습니다. 계정 가입이 없으며 외부 서버와 통신하지 않습니다."],
    ["2. 기기에 저장되는 정보", "알람 시간, 반복, 난이도, 소리 등의 설정은 기기에만 저장되며, 앱을 삭제하면 함께 삭제됩니다."],
    ["3. 알람(AlarmKit)", "설정한 시간에 알람을 울리기 위해 iOS의 알람 기능을 사용합니다. 알람 정보는 iOS가 기기에서 관리합니다."],
    ["4. 모션 센서", "'흔들기' 미션을 위해 기기의 가속도 센서를 사용합니다. 데이터는 그 순간의 판정에만 쓰이며 저장하거나 전송하지 않습니다."],
    ["5. 캘린더", "'공휴일 제외' 설정을 사용할 때에만 공휴일 판단을 위해 캘린더 접근을 요청할 수 있습니다. 공휴일 캘린더만 읽으며 저장하거나 전송하지 않습니다."],
    ["6. 제3자 제공, 광고, 분석", "본 앱은 광고나 분석 도구를 포함하지 않으며 정보를 제3자에게 제공하지 않습니다."],
    ["7. 개정", "본 방침을 개정하는 경우 이 페이지에 공지합니다."],
    ["8. 문의", ""]
  ]
},
es: {
  name: "Español",
  title: "Soporte de Alarm Raid",
  tagline: "La alarma que sigue sonando hasta que completes la misión.",
  aboutH: "Qué es Alarm Raid",
  about: "Alarm Raid es un despertador que se apaga introduciendo un código en un teclado cuyas teclas se mueven y agitando el móvil con fuerza. Aunque pulses Detener en la pantalla bloqueada, vuelve a sonar cada 2 minutos hasta que completes la misión.",
  feats: ["5 niveles de dificultad (Fácil a Infierno), agitar de 10 a 60 segundos", "Elige entre 6 sonidos de alarma y 4 músicas de misión", "Diaria, días laborables, laborables sin festivos de Japón, días concretos o una fecha", "Temporizador de siesta", "Sin cuenta, sin anuncios, sin suscripción"],
  faqH: "Preguntas frecuentes",
  faq: [
    ["La alarma no suena", "Abre Ajustes → Apps → Alarm Raid y activa Alarmas. Si está desactivado, la app no puede programar alarmas."],
    ["Vuelve a sonar después de pulsar Detener", "Es intencionado. Abre la app y completa la misión para cancelar todas las alarmas de seguimiento de ese despertar."],
    ["¿Cómo se detectan los festivos?", "Los festivos de Japón se calculan en tu dispositivo. Si permites el acceso al calendario, también se consultan los calendarios de festivos. Nada sale de tu dispositivo."],
    ["¿Cómo pauso una alarma?", "Desactiva su interruptor en la lista de alarmas de la pantalla de inicio. Al volver a activarlo, se programa desde la próxima hora."],
    ["¿Cómo suena?", "La alarma predeterminada usa un tono grave de 520 Hz, que según la investigación despierta mejor del sueño profundo. Al abrir la app, suena música hasta completar la misión. Ambos se pueden cambiar en cada alarma."],
    ["¿Se pasan mis alarmas a un iPhone nuevo?", "Las alarmas solo se guardan en tu dispositivo, así que vuelve a configurarlas en el nuevo."]
  ],
  contactH: "Contacto",
  contact: "Para errores o sugerencias, escríbenos por correo. Indicar el modelo de iPhone y la versión de iOS ayuda mucho.",
  privacy: "Política de privacidad",
  support: "Soporte",
  pDate: "Fecha de entrada en vigor: 15 de diciembre de 2026",
  p: [
    ["1. Información que recopilamos", "Alarm Raid (“la App”) no recopila información personal ni datos de uso. No hay cuenta y la App no se comunica con ningún servidor externo."],
    ["2. Datos guardados en tu dispositivo", "Los ajustes de tus alarmas (hora, repetición, dificultad, sonido, etc.) se guardan solo en tu dispositivo y se eliminan al borrar la App."],
    ["3. Alarmas (AlarmKit)", "La App usa la función de alarmas de iOS para sonar a la hora que fijes. iOS gestiona esa información en tu dispositivo."],
    ["4. Sensor de movimiento", "La App usa el acelerómetro para la misión de agitar. Los datos solo se usan para esa comprobación y nunca se guardan ni se envían."],
    ["5. Calendario", "Solo si usas la opción de omitir festivos, la App puede pedir acceso al calendario para detectarlos. Solo lee calendarios de festivos y nunca los guarda ni los envía."],
    ["6. Terceros, anuncios y análisis", "La App no contiene anuncios ni herramientas de análisis y no comparte información con terceros."],
    ["7. Cambios", "Cualquier cambio en esta política se publicará en esta página."],
    ["8. Contacto", ""]
  ]
},
fr: {
  name: "Français",
  title: "Assistance Alarm Raid",
  tagline: "Le réveil qui sonne jusqu'à ce que vous terminiez la mission.",
  aboutH: "À propos",
  about: "Alarm Raid est un réveil qui s'arrête quand vous saisissez un code sur un clavier dont les touches bougent, puis secouez fortement votre téléphone. Même si vous touchez Arrêter sur l'écran verrouillé, il sonne à nouveau toutes les 2 minutes jusqu'à la fin de la mission.",
  feats: ["5 niveaux de difficulté (Facile à Enfer), secouer de 10 à 60 secondes", "Choix parmi 6 sons d'alarme et 4 musiques de mission", "Tous les jours, jours ouvrés, jours ouvrés hors jours fériés japonais, jours choisis ou une date", "Minuteur de sieste", "Sans compte, sans publicité, sans abonnement"],
  faqH: "Questions fréquentes",
  faq: [
    ["Mon alarme ne sonne pas", "Ouvrez Réglages → Apps → Alarm Raid et activez Alarmes. Tant que c'est désactivé, l'app ne peut pas programmer d'alarmes."],
    ["Elle sonne encore après avoir touché Arrêter", "C'est voulu. Ouvrez l'app et terminez la mission pour annuler toutes les alarmes de relance de ce réveil."],
    ["Comment les jours fériés sont-ils détectés ?", "Les jours fériés japonais sont calculés sur votre appareil. Si vous autorisez l'accès au calendrier, les calendriers de jours fériés sont aussi consultés. Rien ne quitte votre appareil."],
    ["Comment mettre une alarme en pause ?", "Désactivez son interrupteur dans la liste des alarmes de l'écran d'accueil. Réactivez-le pour la reprogrammer à partir de la prochaine heure."],
    ["Quel son entend-on ?", "L'alarme par défaut utilise un son grave de 520 Hz, qui selon la recherche réveille mieux du sommeil profond. Une fois l'app ouverte, une musique joue jusqu'à la fin de la mission. Les deux se changent pour chaque alarme."],
    ["Mes alarmes passent-elles sur un nouvel iPhone ?", "Les alarmes sont enregistrées uniquement sur votre appareil : configurez-les à nouveau sur le nouveau."]
  ],
  contactH: "Contact",
  contact: "Pour signaler un bug ou faire une demande, écrivez-nous. Indiquer le modèle d'iPhone et la version d'iOS nous aide beaucoup.",
  privacy: "Politique de confidentialité",
  support: "Assistance",
  pDate: "Date d'entrée en vigueur : 15 décembre 2026",
  p: [
    ["1. Informations collectées", "Alarm Raid (« l'App ») ne collecte aucune information personnelle ni donnée d'utilisation. Il n'y a pas de compte et l'App ne communique avec aucun serveur externe."],
    ["2. Données enregistrées sur votre appareil", "Les réglages de vos alarmes (heure, répétition, difficulté, son, etc.) sont enregistrés uniquement sur votre appareil et supprimés avec l'App."],
    ["3. Alarmes (AlarmKit)", "L'App utilise la fonction d'alarme d'iOS pour sonner aux heures choisies. iOS gère ces informations sur votre appareil."],
    ["4. Capteur de mouvement", "L'App utilise l'accéléromètre pour la mission « secouer ». Les données servent uniquement à cette vérification et ne sont jamais enregistrées ni envoyées."],
    ["5. Calendrier", "Uniquement si vous utilisez l'option « sans jours fériés », l'App peut demander l'accès au calendrier pour les détecter. Elle ne lit que les calendriers de jours fériés et ne les enregistre ni ne les transmet."],
    ["6. Tiers, publicité et analyse", "L'App ne contient ni publicité ni outil d'analyse et ne partage aucune information avec des tiers."],
    ["7. Modifications", "Toute modification de cette politique sera publiée sur cette page."],
    ["8. Contact", ""]
  ]
},
hi: {
  name: "हिन्दी",
  title: "Alarm Raid सहायता",
  tagline: "वह अलार्म जो मिशन पूरा होने तक बजता रहता है।",
  aboutH: "Alarm Raid के बारे में",
  about: "Alarm Raid एक अलार्म ऐप है जिसे बंद करने के लिए आपको इधर-उधर घूमते कीपैड पर कोड डालना होता है और फिर फ़ोन को ज़ोर से हिलाना होता है। लॉक स्क्रीन पर 'रोकें' दबाने पर भी, मिशन पूरा होने तक यह हर 2 मिनट में फिर बजता है।",
  feats: ["5 कठिनाई स्तर (आसान से नरक तक), 10–60 सेकंड हिलाना", "6 अलार्म ध्वनियों और 4 मिशन संगीत में से चुनें", "रोज़, कार्यदिवस, जापानी छुट्टियों को छोड़कर कार्यदिवस, चुने हुए दिन या कोई तारीख", "झपकी टाइमर", "कोई खाता नहीं, कोई विज्ञापन नहीं, कोई सदस्यता नहीं"],
  faqH: "अक्सर पूछे जाने वाले प्रश्न",
  faq: [
    ["मेरा अलार्म नहीं बजता", "iPhone में सेटिंग्ज़ → ऐप्स → Alarm Raid खोलें और अलार्म चालू करें। बंद रहने पर ऐप अलार्म सेट नहीं कर सकता।"],
    ["'रोकें' दबाने के बाद भी फिर बजता है", "यह जानबूझकर है। ऐप खोलकर मिशन पूरा करें, तब उस बार के सभी फ़ॉलो-अप अलार्म रुक जाएँगे।"],
    ["छुट्टियाँ कैसे पहचानी जाती हैं?", "जापान की सार्वजनिक छुट्टियाँ आपके डिवाइस पर गणना की जाती हैं। कैलेंडर की अनुमति देने पर छुट्टियों के कैलेंडर भी देखे जाते हैं। कुछ भी डिवाइस से बाहर नहीं भेजा जाता।"],
    ["अलार्म को कुछ समय के लिए कैसे रोकें?", "होम स्क्रीन की अलार्म सूची में उसका स्विच बंद करें। फिर चालू करने पर अगले समय से दोबारा सेट हो जाएगा।"],
    ["कैसी आवाज़ आती है?", "डिफ़ॉल्ट अलार्म 520 Hz की गहरी ध्वनि है, जो शोध के अनुसार गहरी नींद से बेहतर जगाती है। ऐप खोलने पर मिशन पूरा होने तक संगीत बजता रहता है। दोनों हर अलार्म के लिए बदले जा सकते हैं।"],
    ["क्या नए iPhone में अलार्म आ जाएँगे?", "अलार्म केवल आपके डिवाइस पर सहेजे जाते हैं, इसलिए नए डिवाइस पर इन्हें फिर से सेट करें।"]
  ],
  contactH: "संपर्क",
  contact: "बग या सुझाव के लिए हमें ईमेल करें। अपना iPhone मॉडल और iOS संस्करण लिखने से बहुत मदद मिलती है।",
  privacy: "गोपनीयता नीति",
  support: "सहायता",
  pDate: "प्रभावी तिथि: 15 दिसंबर 2026",
  p: [
    ["1. हम कौन-सी जानकारी एकत्र करते हैं", "Alarm Raid (“ऐप”) कोई व्यक्तिगत जानकारी या उपयोग डेटा एकत्र नहीं करता। कोई खाता नहीं है और ऐप किसी बाहरी सर्वर से संपर्क नहीं करता।"],
    ["2. डिवाइस पर सहेजा गया डेटा", "आपके अलार्म की सेटिंग्ज़ (समय, दोहराव, कठिनाई, ध्वनि आदि) केवल आपके डिवाइस पर सहेजी जाती हैं और ऐप हटाने पर हट जाती हैं।"],
    ["3. अलार्म (AlarmKit)", "ऐप आपके चुने हुए समय पर बजने के लिए iOS की अलार्म सुविधा का उपयोग करता है। यह जानकारी iOS आपके डिवाइस पर संभालता है।"],
    ["4. मोशन सेंसर", "हिलाने वाले मिशन के लिए ऐप एक्सेलेरोमीटर का उपयोग करता है। डेटा केवल उसी समय की जाँच में उपयोग होता है और कभी सहेजा या भेजा नहीं जाता।"],
    ["5. कैलेंडर", "केवल 'छुट्टियाँ छोड़ें' विकल्प उपयोग करने पर, छुट्टियाँ पहचानने के लिए ऐप कैलेंडर की अनुमति माँग सकता है। यह केवल छुट्टियों के कैलेंडर पढ़ता है और उन्हें न सहेजता है न भेजता है।"],
    ["6. तृतीय पक्ष, विज्ञापन और विश्लेषण", "ऐप में कोई विज्ञापन या विश्लेषण उपकरण नहीं है और यह किसी तृतीय पक्ष के साथ जानकारी साझा नहीं करता।"],
    ["7. परिवर्तन", "इस नीति में कोई भी बदलाव इसी पेज पर प्रकाशित किया जाएगा।"],
    ["8. संपर्क", ""]
  ]
}
};
const ORDER = ["ja", "en", "zh", "ko", "es", "fr", "hi"];
function pickLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q && I18N[q]) return q;
  const list = navigator.languages || [navigator.language || "ja"];
  for (const l of list) {
    const k = l.toLowerCase().slice(0, 2);
    if (I18N[k]) return k;
  }
  return "en";
}
const ESC = {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"};
function esc(s) { return s.replace(/[&<>"]/g, function (c) { return ESC[c]; }); }
function render(page) {
  const lang = pickLang(), t = I18N[lang];
  document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
  const nav = ORDER.map(function (k) {
    return '<a class="' + (k === lang ? "on" : "") + '" href="?lang=' + k + '">' + I18N[k].name + "</a>";
  }).join("");
  const mail = '<p><a href="mailto:' + MAIL + '">' + MAIL + "</a></p>";
  const hero = function (h, sub) {
    return '<div class="hero"><img src="icon.svg" alt="Alarm Raid"><h1>' + esc(h) + "</h1><p>" + esc(sub) + '</p></div><div class="lang">' + nav + "</div>";
  };
  let body;
  if (page === "privacy") {
    document.title = "Alarm Raid — " + t.privacy;
    body = hero(t.privacy, "Alarm Raid") +
      '<div class="card"><p class="muted">' + esc(t.pDate) + "</p>" +
      t.p.map(function (r) { return "<h3>" + esc(r[0]) + "</h3>" + (r[1] ? "<p>" + esc(r[1]) + "</p>" : mail); }).join("") +
      "</div>" +
      '<footer><a href="index.html?lang=' + lang + '">Alarm Raid ' + esc(t.support) + "</a> · © 2026 Alarm Raid</footer>";
  } else {
    document.title = t.title;
    body = hero("Alarm Raid", t.tagline) +
      "<h2>" + esc(t.aboutH) + '</h2><div class="card"><p>' + esc(t.about) + "</p><ul>" +
      t.feats.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></div>" +
      "<h2>" + esc(t.faqH) + '</h2><div class="card">' +
      t.faq.map(function (r) { return "<h3>" + esc(r[0]) + "</h3><p>" + esc(r[1]) + "</p>"; }).join("") + "</div>" +
      "<h2>" + esc(t.contactH) + '</h2><div class="card"><p>' + esc(t.contact) + "</p>" + mail + "</div>" +
      '<footer><a href="privacy.html?lang=' + lang + '">' + esc(t.privacy) + "</a> · © 2026 Alarm Raid</footer>";
  }
  document.getElementById("app").innerHTML = body;
}
