import { LOCALES, type LocaleT } from './config'
import { hero } from './sections/hero'
import { pillars } from './sections/pillars'
import { servers } from './sections/servers'
import { assets } from './sections/assets'
import { mods } from './sections/mods'
import { stats } from './sections/stats'
import { communities } from './sections/communities'
import { collections } from './sections/collections'
import { api } from './sections/api'
import { blog } from './sections/blog'
import { roadmap } from './sections/roadmap'
import { feedback } from './sections/feedback'
import { platform } from './sections/platform'
import { tmcApp } from './sections/tmcApp'
import { apiTool } from './sections/apiTool'
import { joinCommunity } from './sections/joinCommunity'
import { pageMeta } from './sections/pageMeta'
import { shellNav } from './sections/shellNav'
import { shellSidebar } from '@modcommunity/shared/i18n'
import { shellFooter } from './sections/shellFooter'
import { notFound } from './sections/notFound'
import { ads } from './sections/ads'

/**
 * The landing site's message catalogue. `en` is the reference (complete) shape;
 * every other locale is a deep-partial that falls back to English per-key (see
 * ./t.ts), so a half-translated locale still renders — it just shows English for
 * the keys it hasn't filled yet.
 *
 * Progressive fill: the shell (nav / footer / sidebar / picker / chrome) is
 * translated across all 9 locales; the landing-page section copy is added
 * section by section.
 */
export const en = {
    sidebar: {
        expand: 'Expand sidebar',
        collapse: 'Collapse sidebar',
        // The rail rests collapsed and opens on hover, so its toggle PINS
        // rather than expands — these are the labels the shared <Sidebar/>
        // uses for it then, and city carries the same pair.
        pin: 'Keep sidebar open',
        unpin: 'Unpin sidebar',
    },
    // Labels for the mobile drawer trigger, ported verbatim from website-city's
    // `nav.mobile.*` so both shells announce the menu identically.
    mobile: {
        open: 'Open navigation menu',
        close: 'Close menu',
        title: 'Navigation menu',
    },
    account: {
        signIn: 'Sign In',
        myAccount: 'My Account',
        app: 'App',
        dashboard: 'Dashboard',
    },
    appSwitcher: {
        find: "Find your game",
        open: "Open the app menu",
        hint: "Games, mods and servers",
        search: "Search games…",
        none: "No games match.",
        visit: "Open game page",
        sort: "Sort",
        sortPopular: "Most popular",
        sortName: "Name (A–Z)",
        sortTotal: "Most content",
        loading: "Loading…",
        contentTypes: {
            asset: "Assets",
            mod: "Mods",
            server: "Servers",
            community: "Communities",
            article: "Articles",
            collection: "Collections",
            group: "Groups",
        },
    },
    theme: {
        toLight: 'Switch to light mode',
        toDark: 'Switch to dark mode',
    },
    picker: {
        select: 'Select a language',
        current: 'Language: {name}',
    },
    // The floating scroll-to-top button. Mirrors website-city's
    // `common.actions.backToTop`, which now carries all nine languages — this
    // used to be English-only here because city's copy was.
    actions: {
        backToTop: 'Back to top',
    },
    /*
     * The bottom-right launcher block — Play, Console, Chat. Ported from
     * website-city's `chat.dock.*` and `chat.widget.*`, whose row this one
     * mirrors.
     *
     * `play` and `playAria` are translated in every locale, word for word as
     * website-city's: the button says "Play Games" and opens GameSpice /games
     * in a new tab, the same on all three shells. `console` stays English
     * because city fills it under `en` alone. `chat` is city's `widget.aria`,
     * which IS translated there.
     *
     * `signIn` is the one string taken from THIS catalogue rather than city's:
     * it repeats `account.signIn`, because the header button and the launcher's
     * signed-out title sit on the same page and must not offer two different
     * words for the same act. (City's `chat.widget.signIn` says サインイン where
     * its account menu says ログイン; that is not worth copying.)
     */
    dock: {
        play: 'Play Games',
        playAria: 'Play Games on GameSpice (opens in a new tab)',
        console: 'Console',
        chat: 'Open chats',
        /*
         * `chatLabel` is the noun on the phone stack's row, where `chat` — a
         * verb phrase, because it is the aria-label of an unlabelled square —
         * would sit beside "Play" and "Console" reading like an instruction.
         * It is the one dock string with no counterpart in city, which has no
         * labelled chat control to name.
         */
        chatLabel: 'Chat',
        /*
         * The phone launcher's collapsed/expanded toggle. Translated, unlike
         * `console` above, which stays English because city fills it under `en`
         * alone and the same button must not read differently
         * between the shells — this control does not exist over there yet, so
         * there is nothing to stay in step with.
         */
        open: 'Open the play menu',
        close: 'Close the play menu',
        signIn: 'Sign in',
    },
}

export type Messages = typeof en

type DeepPartial<T> = {
    [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K]
}

const es: DeepPartial<Messages> = {
    sidebar: {
        expand: 'Expandir barra lateral',
        collapse: 'Contraer barra lateral',
        pin: 'Mantener la barra lateral abierta',
        unpin: 'Desanclar la barra lateral',
    },
    mobile: {
        open: 'Abrir menú de navegación',
        close: 'Cerrar menú',
        title: 'Menú de navegación',
    },
    account: { signIn: 'Iniciar sesión', myAccount: 'Mi cuenta', app: 'Aplicación', dashboard: 'Panel' },
    appSwitcher: {
        find: "Encuentre su juego",
        open: "Abrir el menú de la aplicación",
        hint: "Juegos, mods y servidores",
        search: "Buscar juegos…",
        none: "Ningún juego coincide.",
        visit: "Abrir la página del juego",
        sort: "Ordenar",
        sortPopular: "Más populares",
        sortName: "Nombre (A–Z)",
        sortTotal: "Más contenido",
        loading: "Cargando…",
        contentTypes: {
            asset: "Recursos",
            mod: "Mods",
            server: "Servidores",
            community: "Comunidades",
            article: "Artículos",
            collection: "Colecciones",
            group: "Grupos",
        },
    },
    theme: {
        toLight: 'Cambiar al modo claro',
        toDark: 'Cambiar al modo oscuro',
    },
    picker: { select: 'Selecciona un idioma', current: 'Idioma: {name}' },
    actions: { backToTop: 'Volver arriba' },
    dock: {
        play: 'Jugar a juegos',
        playAria: 'Jugar a juegos en GameSpice (se abre en una pestaña nueva)',
        console: 'Console',
        chat: 'Abrir los chats',
        chatLabel: 'Chats',
        open: 'Abrir el menú de juego',
        close: 'Cerrar el menú de juego',
        signIn: 'Iniciar sesión',
    },
}

const fr: DeepPartial<Messages> = {
    sidebar: {
        expand: 'Déplier la barre latérale',
        collapse: 'Replier la barre latérale',
        pin: 'Garder la barre latérale ouverte',
        unpin: 'Détacher la barre latérale',
    },
    mobile: {
        open: 'Ouvrir le menu de navigation',
        close: 'Fermer le menu',
        title: 'Menu de navigation',
    },
    account: { signIn: 'Se connecter', myAccount: 'Mon compte', app: 'Application', dashboard: 'Tableau de bord' },
    appSwitcher: {
        find: "Trouvez votre jeu",
        open: "Ouvrir le menu de l'application",
        hint: "Jeux, mods et serveurs",
        search: "Rechercher des jeux…",
        none: "Aucun jeu ne correspond.",
        visit: "Ouvrir la page du jeu",
        sort: "Trier",
        sortPopular: "Plus populaires",
        sortName: "Nom (A–Z)",
        sortTotal: "Plus de contenu",
        loading: "Chargement…",
        contentTypes: {
            asset: "Ressources",
            mod: "Mods",
            server: "Serveurs",
            community: "Communautés",
            article: "Articles",
            collection: "Collections",
            group: "Groupes",
        },
    },
    theme: {
        toLight: 'Passer au mode clair',
        toDark: 'Passer au mode sombre',
    },
    picker: {
        select: 'Sélectionner une langue',
        current: 'Langue : {name}',
    },
    actions: { backToTop: 'Retour en haut' },
    dock: {
        play: 'Jouer aux jeux',
        playAria: 'Jouer aux jeux sur GameSpice (s’ouvre dans un nouvel onglet)',
        console: 'Console',
        chat: 'Ouvrir les discussions',
        chatLabel: 'Discussions',
        open: 'Ouvrir le menu de jeu',
        close: 'Fermer le menu de jeu',
        signIn: 'Se connecter',
    },
}

const de: DeepPartial<Messages> = {
    sidebar: {
        expand: 'Seitenleiste ausklappen',
        collapse: 'Seitenleiste einklappen',
        pin: 'Seitenleiste offen halten',
        unpin: 'Seitenleiste lösen',
    },
    mobile: {
        open: 'Navigationsmenü öffnen',
        close: 'Menü schließen',
        title: 'Navigationsmenü',
    },
    account: { signIn: 'Anmelden', myAccount: 'Mein Konto', app: 'App', dashboard: 'Dashboard' },
    appSwitcher: {
        find: "Finden Sie Ihr Spiel",
        open: "App-Menü öffnen",
        hint: "Spiele, Mods und Server",
        search: "Spiele suchen …",
        none: "Keine passenden Spiele.",
        visit: "Spielseite öffnen",
        sort: "Sortieren",
        sortPopular: "Beliebteste",
        sortName: "Name (A–Z)",
        sortTotal: "Meiste Inhalte",
        loading: "Wird geladen …",
        contentTypes: {
            asset: "Assets",
            mod: "Mods",
            server: "Server",
            community: "Communitys",
            article: "Artikel",
            collection: "Sammlungen",
            group: "Gruppen",
        },
    },
    theme: {
        toLight: 'Zu hellem Modus wechseln',
        toDark: 'Zu dunklem Modus wechseln',
    },
    picker: {
        select: 'Sprache auswählen',
        current: 'Sprache: {name}',
    },
    actions: { backToTop: 'Nach oben' },
    dock: {
        play: 'Spiele spielen',
        playAria: 'Spiele auf GameSpice spielen (öffnet in einem neuen Tab)',
        console: 'Console',
        chat: 'Chats öffnen',
        chatLabel: 'Chats',
        open: 'Spielmenü öffnen',
        close: 'Spielmenü schließen',
        signIn: 'Anmelden',
    },
}

const ru: DeepPartial<Messages> = {
    sidebar: {
        expand: 'Развернуть боковую панель',
        collapse: 'Свернуть боковую панель',
        pin: 'Закрепить боковую панель',
        unpin: 'Открепить боковую панель',
    },
    mobile: {
        open: 'Открыть меню навигации',
        close: 'Закрыть меню',
        title: 'Меню навигации',
    },
    account: { signIn: 'Войти', myAccount: 'Мой аккаунт', app: 'Приложение', dashboard: 'Панель управления' },
    appSwitcher: {
        find: "Найдите свою игру",
        open: "Открыть меню приложения",
        hint: "Игры, моды и серверы",
        search: "Поиск игр…",
        none: "Подходящих игр нет.",
        visit: "Открыть страницу игры",
        sort: "Сортировка",
        sortPopular: "Самые популярные",
        sortName: "По названию (А–Я)",
        sortTotal: "Больше контента",
        loading: "Загрузка…",
        contentTypes: {
            asset: "Ассеты",
            mod: "Моды",
            server: "Серверы",
            community: "Сообщества",
            article: "Статьи",
            collection: "Коллекции",
            group: "Группы",
        },
    },
    theme: {
        toLight: 'Переключить на светлую тему',
        toDark: 'Переключить на тёмную тему',
    },
    picker: { select: 'Выберите язык', current: 'Язык: {name}' },
    actions: { backToTop: 'Наверх' },
    dock: {
        play: 'Играть в игры',
        playAria: 'Играть в игры на GameSpice (откроется в новой вкладке)',
        console: 'Console',
        chat: 'Открыть чаты',
        chatLabel: 'Чаты',
        open: 'Открыть игровое меню',
        close: 'Закрыть игровое меню',
        signIn: 'Войти',
    },
}

const nl: DeepPartial<Messages> = {
    sidebar: {
        expand: 'Zijbalk uitklappen',
        collapse: 'Zijbalk inklappen',
        pin: 'Zijbalk open houden',
        unpin: 'Zijbalk losmaken',
    },
    mobile: {
        open: 'Navigatiemenu openen',
        close: 'Menu sluiten',
        title: 'Navigatiemenu',
    },
    account: { signIn: 'Inloggen', myAccount: 'Mijn account', app: 'App', dashboard: 'Dashboard' },
    appSwitcher: {
        find: "Vind uw game",
        open: "Appmenu openen",
        hint: "Games, mods en servers",
        search: "Games zoeken…",
        none: "Geen games gevonden.",
        visit: "Gamepagina openen",
        sort: "Sorteren",
        sortPopular: "Populairst",
        sortName: "Naam (A–Z)",
        sortTotal: "Meeste inhoud",
        loading: "Laden…",
        contentTypes: {
            asset: "Assets",
            mod: "Mods",
            server: "Servers",
            community: "Communities",
            article: "Artikelen",
            collection: "Collecties",
            group: "Groepen",
        },
    },
    theme: {
        toLight: 'Overschakelen naar lichte modus',
        toDark: 'Overschakelen naar donkere modus',
    },
    picker: { select: 'Kies een taal', current: 'Taal: {name}' },
    actions: { backToTop: 'Terug naar boven' },
    dock: {
        play: 'Games spelen',
        playAria: 'Games spelen op GameSpice (opent in een nieuw tabblad)',
        console: 'Console',
        chat: 'Chats openen',
        chatLabel: 'Chats',
        open: 'Speelmenu openen',
        close: 'Speelmenu sluiten',
        signIn: 'Inloggen',
    },
}

const ja: DeepPartial<Messages> = {
    sidebar: {
        expand: 'サイドバーを開く',
        collapse: 'サイドバーを閉じる',
        pin: 'サイドバーを開いたままにする',
        unpin: 'サイドバーの固定を解除',
    },
    mobile: {
        open: 'ナビゲーションメニューを開く',
        close: 'メニューを閉じる',
        title: 'ナビゲーションメニュー',
    },
    account: { signIn: 'ログイン', myAccount: 'マイアカウント', app: 'アプリ', dashboard: 'ダッシュボード' },
    appSwitcher: {
        find: "ゲームを探す",
        open: "アプリメニューを開く",
        hint: "ゲーム、MOD、サーバー",
        search: "ゲームを検索…",
        none: "一致するゲームがありません。",
        visit: "ゲームのページを開く",
        sort: "並べ替え",
        sortPopular: "人気順",
        sortName: "名前順（A–Z）",
        sortTotal: "コンテンツ数順",
        loading: "読み込み中…",
        contentTypes: {
            asset: "アセット",
            mod: "MOD",
            server: "サーバー",
            community: "コミュニティ",
            article: "記事",
            collection: "コレクション",
            group: "グループ",
        },
    },
    theme: {
        toLight: 'ライトモードに切り替え',
        toDark: 'ダークモードに切り替え',
    },
    picker: { select: '言語を選択', current: '言語: {name}' },
    actions: { backToTop: 'トップへ戻る' },
    dock: {
        play: 'ゲームをプレイ',
        playAria: 'GameSpice でゲームをプレイ（新しいタブで開きます）',
        console: 'Console',
        chat: 'チャットを開く',
        chatLabel: 'チャット',
        open: 'プレイメニューを開く',
        close: 'プレイメニューを閉じる',
        signIn: 'ログイン',
    },
}

const zh: DeepPartial<Messages> = {
    sidebar: {
        expand: '展开侧边栏',
        collapse: '收起侧边栏',
        pin: '保持侧边栏展开',
        unpin: '取消固定侧边栏',
    },
    mobile: {
        open: '打开导航菜单',
        close: '关闭菜单',
        title: '导航菜单',
    },
    account: { signIn: '登录', myAccount: '我的账户', app: '应用', dashboard: '控制台' },
    appSwitcher: {
        find: "查找您的游戏",
        open: "打开应用菜单",
        hint: "游戏、模组和服务器",
        search: "搜索游戏…",
        none: "没有匹配的游戏。",
        visit: "打开游戏页面",
        sort: "排序",
        sortPopular: "最受欢迎",
        sortName: "名称（A–Z）",
        sortTotal: "内容最多",
        loading: "加载中…",
        contentTypes: {
            asset: "资源",
            mod: "模组",
            server: "服务器",
            community: "社区",
            article: "文章",
            collection: "合集",
            group: "群组",
        },
    },
    theme: {
        toLight: '切换到浅色模式',
        toDark: '切换到深色模式',
    },
    picker: { select: '选择语言', current: '语言：{name}' },
    actions: { backToTop: '回到顶部' },
    dock: {
        play: '玩游戏',
        playAria: '在 GameSpice 上玩游戏（在新标签页中打开）',
        console: 'Console',
        chat: '打开聊天',
        chatLabel: '聊天',
        open: '打开游戏菜单',
        close: '关闭游戏菜单',
        signIn: '登录',
    },
}

const pt: DeepPartial<Messages> = {
    sidebar: {
        expand: 'Expandir barra lateral',
        collapse: 'Recolher barra lateral',
        pin: 'Manter a barra lateral aberta',
        unpin: 'Desafixar a barra lateral',
    },
    mobile: {
        open: 'Abrir menu de navegação',
        close: 'Fechar menu',
        title: 'Menu de navegação',
    },
    account: { signIn: 'Entrar', myAccount: 'Minha conta', app: 'Aplicativo', dashboard: 'Painel' },
    appSwitcher: {
        find: "Encontre o seu jogo",
        open: "Abrir o menu da aplicação",
        hint: "Jogos, mods e servidores",
        search: "Pesquisar jogos…",
        none: "Nenhum jogo encontrado.",
        visit: "Abrir a página do jogo",
        sort: "Ordenar",
        sortPopular: "Mais populares",
        sortName: "Nome (A–Z)",
        sortTotal: "Mais conteúdo",
        loading: "A carregar…",
        contentTypes: {
            asset: "Recursos",
            mod: "Mods",
            server: "Servidores",
            community: "Comunidades",
            article: "Artigos",
            collection: "Coleções",
            group: "Grupos",
        },
    },
    theme: {
        toLight: 'Mudar para o modo claro',
        toDark: 'Mudar para o modo escuro',
    },
    picker: { select: 'Selecione um idioma', current: 'Idioma: {name}' },
    actions: { backToTop: 'Voltar ao topo' },
    dock: {
        play: 'Jogar jogos',
        playAria: 'Jogar jogos no GameSpice (abre num novo separador)',
        console: 'Console',
        chat: 'Abrir conversas',
        chatLabel: 'Conversas',
        open: 'Abrir o menu de jogo',
        close: 'Fechar o menu de jogo',
        signIn: 'Entrar',
    },
}

const SHELL: Record<LocaleT, DeepPartial<Messages>> = {
    en,
    es,
    fr,
    de,
    ru,
    nl,
    ja,
    zh,
    pt,
}

// Landing-page section catalogues, merged under the `landing` namespace. Each
// section lives in its own file (src/i18n/sections/*) so translations can be
// filled in section by section without collisions.
const SECTIONS = {
    hero,
    pillars,
    servers,
    assets,
    mods,
    stats,
    communities,
    collections,
    api,
    roadmap,
    feedback,
    blog,
    platform,
    joinCommunity,
    pageMeta,
    // The two dedicated product pages (/tmc-cli; /tmc-app now redirects to gamespice.net/app). They live in the
    // same `landing.*` namespace as the home-page sections because they are
    // landing pages too — `landing.tmcApp.*` (the copy button only) and `landing.apiTool.*`.
    tmcApp,
    apiTool,
}

function landingFor(locale: LocaleT): Record<string, Record<string, string>> {
    const out: Record<string, Record<string, string>> = {}
    for (const [name, cat] of Object.entries(SECTIONS)) {
        out[name] = cat[locale] ?? cat.en
    }
    return out
}

// Filled by iterating LOCALES, so every key is present. Built with a typed
// accumulator rather than Object.fromEntries, whose `{ [k: string]: … }` return
// type can't be cast to a Record with required locale keys.
const BY_LOCALE = {} as Record<LocaleT, Record<string, unknown>>

for (const loc of LOCALES) {
    BY_LOCALE[loc] = {
        ...SHELL[loc],
        landing: landingFor(loc),
        // Header nav labels/descriptions, shared verbatim with website-city.
        nav: shellNav[loc],
        /*
         * Primary-sidebar labels, likewise ported from city. Its own namespace
         * rather than a merge into the shell strings above: the rail needs ~35
         * strings, most of which (Overview, My Mods, Live now, …) mean nothing
         * outside it, and keeping them together is what makes "does this match
         * city's SIDEBAR_SECTIONS?" answerable by reading one file.
         */
        rail: shellSidebar[loc],
        /*
         * Footer slogan, copyright, headings and link labels, ported from
         * city's `locales/<lang>/footer.json`. Its own namespace for the same
         * reason as `rail`: it mirrors ONE of city's catalogues one-to-one, so
         * "does this match city's footer?" is a single-file diff. The labels
         * used to be spread through a generic `common.*` block that no other
         * surface read, which is how the two footers drifted apart.
         */
        footer: shellFooter[loc],
        /*
         * The 404 copy. Also its own namespace because 404.astro ships the
         * whole catalogue to the browser and picks a locale at runtime — the
         * static build cannot know which language an unmatched URL was meant
         * to be.
         */
        notFound: notFound[loc],
        // Advertising label, consent banner and the privacy-policy section.
        ads: ads[loc],
    }
}

/** Every locale's shell strings plus its merged landing-page catalogue. */
export const MESSAGES: Record<LocaleT, Record<string, unknown>> = BY_LOCALE
