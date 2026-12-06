import type { SectionCatalog } from './types'

/**
 * Advertising copy: the "Advertisement" label above each slot, the consent
 * banner, and the privacy-policy section that explains Google advertising
 * cookies. All of it is only rendered when ads are on (`PUBLIC_ADSENSE_CLIENT`
 * set); with ads off none of it reaches a page. Plain text, no HTML, because
 * the banner strings cross into a React island as props.
 *
 * `p1..p4` are the policy section's paragraphs. The rest of the legal pages are
 * English in every locale, so this section is the one part of them that is
 * translated: it is what a visitor in Madrid or Tokyo needs to read before
 * accepting advertising cookies.
 */
export const ads: SectionCatalog = {
    en: {
        label: 'Advertisement',
        banner: 'We use cookies to show and measure ads. You can accept personalised ads or keep them non-personalised.',
        accept: 'Accept',
        reject: 'Reject',
        privacy: 'Privacy policy',
        policyTitle: 'Advertising & Consent',
        p1: 'Some pages show advertisements served by Google AdSense. Google and its partners use cookies and similar identifiers to serve and measure ads, and, if you accept, to personalise them. Pages that hold forms, uploads, downloads or account controls, and this privacy policy, show no ads.',
        p2: 'Before any advertising cookie is used, a banner asks for your choice. Until you choose, personalised advertising, ad user data and advertising storage stay denied and ads, where shown, are non-personalised. Rejecting is as easy as accepting. Your choice is stored in the tmc_ads_consent cookie for 180 days, and a Global Privacy Control or Do Not Track signal keeps personalisation off even if you accept.',
        p3: 'To change your choice, delete the tmc_ads_consent cookie in your browser and reload any page; the banner returns. You can also manage Google ad personalisation at adssettings.google.com, and learn how Google uses data from sites that use its services at policies.google.com/technologies/partner-sites.',
        p4: 'Google acts as an independent controller for advertising data. Nothing from your TMC account is shared with advertisers.',
    },
    es: {
        label: 'Publicidad',
        banner: 'Usamos cookies para mostrar y medir anuncios. Puedes aceptar anuncios personalizados o mantenerlos no personalizados.',
        accept: 'Aceptar',
        reject: 'Rechazar',
        privacy: 'Política de privacidad',
        policyTitle: 'Publicidad y consentimiento',
        p1: 'Algunas páginas muestran anuncios de Google AdSense. Google y sus socios usan cookies e identificadores similares para mostrar y medir anuncios y, si aceptas, para personalizarlos. Las páginas con formularios, subidas, descargas o controles de cuenta, y esta política de privacidad, no muestran anuncios.',
        p2: 'Antes de usar cualquier cookie publicitaria, un aviso te pide tu elección. Hasta que elijas, la personalización, los datos de usuario para anuncios y el almacenamiento publicitario permanecen denegados y los anuncios, donde aparezcan, no son personalizados. Rechazar es tan fácil como aceptar. Tu elección se guarda 180 días en la cookie tmc_ads_consent, y una señal Global Privacy Control o No rastrear mantiene la personalización desactivada aunque aceptes.',
        p3: 'Para cambiar tu elección, borra la cookie tmc_ads_consent en tu navegador y recarga cualquier página; el aviso volverá. También puedes gestionar la personalización de anuncios de Google en adssettings.google.com y consultar cómo Google usa los datos de los sitios que usan sus servicios en policies.google.com/technologies/partner-sites.',
        p4: 'Google actúa como responsable independiente de los datos publicitarios. Nada de tu cuenta de TMC se comparte con anunciantes.',
    },
    fr: {
        label: 'Publicité',
        banner: 'Nous utilisons des cookies pour afficher et mesurer les annonces. Vous pouvez accepter les annonces personnalisées ou les garder non personnalisées.',
        accept: 'Accepter',
        reject: 'Refuser',
        privacy: 'Politique de confidentialité',
        policyTitle: 'Publicité et consentement',
        p1: 'Certaines pages affichent des annonces diffusées par Google AdSense. Google et ses partenaires utilisent des cookies et identifiants similaires pour diffuser et mesurer les annonces et, si vous acceptez, les personnaliser. Les pages contenant des formulaires, envois, téléchargements ou commandes de compte, ainsi que cette politique de confidentialité, n\'affichent aucune annonce.',
        p2: 'Avant tout cookie publicitaire, une bannière vous demande votre choix. Tant que vous n\'avez pas choisi, la personnalisation, les données utilisateur pour les annonces et le stockage publicitaire restent refusés et les annonces affichées ne sont pas personnalisées. Refuser est aussi simple qu\'accepter. Votre choix est conservé 180 jours dans le cookie tmc_ads_consent, et un signal Global Privacy Control ou Do Not Track maintient la personnalisation désactivée même si vous acceptez.',
        p3: 'Pour modifier votre choix, supprimez le cookie tmc_ads_consent dans votre navigateur et rechargez une page ; la bannière reviendra. Vous pouvez aussi gérer la personnalisation des annonces Google sur adssettings.google.com et voir comment Google utilise les données des sites qui utilisent ses services sur policies.google.com/technologies/partner-sites.',
        p4: 'Google agit comme responsable de traitement indépendant pour les données publicitaires. Rien de votre compte TMC n\'est partagé avec les annonceurs.',
    },
    de: {
        label: 'Anzeige',
        banner: 'Wir verwenden Cookies, um Anzeigen auszuspielen und zu messen. Du kannst personalisierte Anzeigen zulassen oder sie nicht personalisiert lassen.',
        accept: 'Akzeptieren',
        reject: 'Ablehnen',
        privacy: 'Datenschutzerklärung',
        policyTitle: 'Werbung und Einwilligung',
        p1: 'Einige Seiten zeigen Anzeigen von Google AdSense. Google und seine Partner verwenden Cookies und ähnliche Kennungen, um Anzeigen auszuspielen und zu messen und, wenn du zustimmst, zu personalisieren. Seiten mit Formularen, Uploads, Downloads oder Kontosteuerung sowie diese Datenschutzerklärung zeigen keine Anzeigen.',
        p2: 'Bevor ein Werbe-Cookie verwendet wird, fragt ein Banner nach deiner Entscheidung. Bis du entscheidest, bleiben Personalisierung, Nutzerdaten für Werbung und Werbespeicher verweigert, und Anzeigen sind nicht personalisiert. Ablehnen ist genauso einfach wie Akzeptieren. Deine Wahl wird 180 Tage lang im Cookie tmc_ads_consent gespeichert; ein Global-Privacy-Control- oder Do-Not-Track-Signal hält die Personalisierung auch nach dem Akzeptieren aus.',
        p3: 'Um deine Wahl zu ändern, lösche das Cookie tmc_ads_consent in deinem Browser und lade eine Seite neu; das Banner erscheint wieder. Die Personalisierung von Google-Anzeigen kannst du unter adssettings.google.com verwalten; wie Google Daten von Websites mit seinen Diensten nutzt, steht unter policies.google.com/technologies/partner-sites.',
        p4: 'Google ist für Werbedaten ein eigenständiger Verantwortlicher. Aus deinem TMC-Konto wird nichts an Werbetreibende weitergegeben.',
    },
    ru: {
        label: 'Реклама',
        banner: 'Мы используем файлы cookie для показа и измерения рекламы. Вы можете разрешить персонализированную рекламу или оставить её неперсонализированной.',
        accept: 'Принять',
        reject: 'Отклонить',
        privacy: 'Политика конфиденциальности',
        policyTitle: 'Реклама и согласие',
        p1: 'На некоторых страницах показывается реклама Google AdSense. Google и его партнёры используют файлы cookie и похожие идентификаторы для показа и измерения рекламы, а с вашего согласия и для её персонализации. На страницах с формами, загрузками, скачиванием или управлением аккаунтом, а также в этой политике конфиденциальности реклама не показывается.',
        p2: 'Прежде чем использовать рекламные cookie, баннер спросит ваш выбор. Пока вы не выбрали, персонализация, данные пользователя для рекламы и рекламное хранилище остаются отключёнными, а реклама неперсонализирована. Отказаться так же просто, как принять. Выбор хранится 180 дней в cookie tmc_ads_consent, а сигнал Global Privacy Control или Do Not Track оставляет персонализацию выключенной, даже если вы приняли.',
        p3: 'Чтобы изменить выбор, удалите cookie tmc_ads_consent в браузере и перезагрузите страницу: баннер появится снова. Персонализацию рекламы Google можно настроить на adssettings.google.com, а как Google использует данные сайтов, применяющих его сервисы, описано на policies.google.com/technologies/partner-sites.',
        p4: 'Google выступает независимым оператором рекламных данных. Ничто из вашего аккаунта TMC не передаётся рекламодателям.',
    },
    nl: {
        label: 'Advertentie',
        banner: 'We gebruiken cookies om advertenties te tonen en te meten. Je kunt gepersonaliseerde advertenties accepteren of ze niet-gepersonaliseerd houden.',
        accept: 'Accepteren',
        reject: 'Weigeren',
        privacy: 'Privacybeleid',
        policyTitle: 'Advertenties en toestemming',
        p1: 'Sommige pagina\'s tonen advertenties van Google AdSense. Google en zijn partners gebruiken cookies en vergelijkbare identificatoren om advertenties te tonen en te meten en, als je accepteert, te personaliseren. Pagina\'s met formulieren, uploads, downloads of accountbediening, en dit privacybeleid, tonen geen advertenties.',
        p2: 'Voordat een advertentiecookie wordt gebruikt, vraagt een banner om je keuze. Tot je kiest blijven personalisatie, gebruikersgegevens voor advertenties en advertentieopslag geweigerd en zijn advertenties niet-gepersonaliseerd. Weigeren is net zo makkelijk als accepteren. Je keuze wordt 180 dagen bewaard in de cookie tmc_ads_consent; een Global Privacy Control- of Do Not Track-signaal houdt personalisatie uit, ook als je accepteert.',
        p3: 'Wil je je keuze wijzigen, verwijder dan de cookie tmc_ads_consent in je browser en laad een pagina opnieuw; de banner komt terug. Je beheert de personalisatie van Google-advertenties op adssettings.google.com en leest hoe Google gegevens van sites met zijn diensten gebruikt op policies.google.com/technologies/partner-sites.',
        p4: 'Google is voor advertentiegegevens een zelfstandige verwerkingsverantwoordelijke. Niets uit je TMC-account wordt met adverteerders gedeeld.',
    },
    ja: {
        label: '広告',
        banner: '広告の表示と効果測定のために Cookie を使用します。パーソナライズ広告を許可するか、非パーソナライズのままにするか選べます。',
        accept: '同意する',
        reject: '拒否する',
        privacy: 'プライバシーポリシー',
        policyTitle: '広告と同意',
        p1: '一部のページでは Google AdSense の広告を表示します。Google とそのパートナーは、広告の配信と効果測定のために、また同意された場合はパーソナライズのために、Cookie や類似の識別子を使用します。フォーム、アップロード、ダウンロード、アカウント操作を含むページおよびこのプライバシーポリシーには広告を表示しません。',
        p2: '広告用 Cookie を使用する前に、バナーで選択をお願いします。選択するまでは、パーソナライズ、広告用ユーザーデータ、広告用ストレージは拒否のままで、表示される広告は非パーソナライズです。拒否は同意と同じ手軽さで行えます。選択は Cookie「tmc_ads_consent」に 180 日間保存され、Global Privacy Control または Do Not Track が有効な場合は、同意してもパーソナライズは無効のままです。',
        p3: '選択を変更するには、ブラウザで Cookie「tmc_ads_consent」を削除してページを再読み込みしてください。バナーが再表示されます。Google の広告のパーソナライズは adssettings.google.com で管理でき、Google のサービスを使うサイトのデータの扱いは policies.google.com/technologies/partner-sites で確認できます。',
        p4: 'Google は広告データについて独立した管理者として行動します。TMC アカウントの情報が広告主に共有されることはありません。',
    },
    zh: {
        label: '广告',
        banner: '我们使用 Cookie 来展示和衡量广告。您可以接受个性化广告，或保持非个性化。',
        accept: '接受',
        reject: '拒绝',
        privacy: '隐私政策',
        policyTitle: '广告与同意',
        p1: '部分页面会展示 Google AdSense 提供的广告。Google 及其合作伙伴使用 Cookie 和类似标识符来投放和衡量广告，并在您接受后进行个性化。包含表单、上传、下载或账户控制的页面以及本隐私政策不展示广告。',
        p2: '在使用任何广告 Cookie 之前，横幅会询问您的选择。在您选择之前，个性化、广告用户数据和广告存储保持拒绝状态，所展示的广告均为非个性化广告。拒绝与接受同样简单。您的选择会保存在 Cookie“tmc_ads_consent”中 180 天；若启用了 Global Privacy Control 或 Do Not Track，即使您接受，个性化仍保持关闭。',
        p3: '如需更改选择，请在浏览器中删除 Cookie“tmc_ads_consent”并刷新页面，横幅将再次出现。您可在 adssettings.google.com 管理 Google 广告个性化，并在 policies.google.com/technologies/partner-sites 了解 Google 如何使用使用其服务的网站的数据。',
        p4: 'Google 是广告数据的独立控制者。您的 TMC 账户信息不会与广告商共享。',
    },
    pt: {
        label: 'Publicidade',
        banner: 'Usamos cookies para exibir e medir anúncios. Você pode aceitar anúncios personalizados ou mantê-los não personalizados.',
        accept: 'Aceitar',
        reject: 'Recusar',
        privacy: 'Política de privacidade',
        policyTitle: 'Publicidade e consentimento',
        p1: 'Algumas páginas exibem anúncios do Google AdSense. O Google e seus parceiros usam cookies e identificadores semelhantes para exibir e medir anúncios e, se você aceitar, personalizá-los. Páginas com formulários, envios, downloads ou controles de conta, e esta política de privacidade, não exibem anúncios.',
        p2: 'Antes de qualquer cookie de publicidade ser usado, um aviso pede a sua escolha. Até você escolher, a personalização, os dados de usuário para anúncios e o armazenamento publicitário permanecem negados e os anúncios exibidos não são personalizados. Recusar é tão fácil quanto aceitar. Sua escolha é guardada por 180 dias no cookie tmc_ads_consent, e um sinal Global Privacy Control ou Do Not Track mantém a personalização desligada mesmo que você aceite.',
        p3: 'Para mudar sua escolha, apague o cookie tmc_ads_consent no navegador e recarregue uma página; o aviso volta. Você também pode gerenciar a personalização de anúncios do Google em adssettings.google.com e ver como o Google usa dados de sites que usam seus serviços em policies.google.com/technologies/partner-sites.',
        p4: 'O Google atua como controlador independente dos dados de publicidade. Nada da sua conta TMC é compartilhado com anunciantes.',
    },
}
