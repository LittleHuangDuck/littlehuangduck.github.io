export interface PcCategory {
  slug: string;
  name: string;
  icon: string;
  summary: string;
  intro: string;
  tips: string[];
}

export interface PcArticleMeta {
  slug: string;
  category: string;
  title: string;
  description: string;
  href: string;
  date: string;
  minutes: number;
  level: string;
  risk: string;
  tags: string[];
  featured?: boolean;
}

export const PC_CATEGORIES: PcCategory[] = [
  {
    slug: 'system',
    name: '系统设置',
    icon: '⚙️',
    summary: '把 Windows 11 调成自己顺手的样子：显示与声音、安全防骗、更新、电源、通知、任务栏。',
    intro: '刚拿到电脑，或者用了一段时间总觉得不顺手？这里按“新手先改哪些、改了会怎样”的顺序，把 Windows 11 的设置一项项讲清楚。',
    tips: ['先做系统更新，再折腾其他设置', '改设置前不用怕，界面里都有「恢复默认」或可以改回来', '每篇都标出推荐选项，照着勾就行'],
  },
  {
    slug: 'cleanup',
    name: '清理优化',
    icon: '🧹',
    summary: 'C 盘红了、电脑变卡？用系统自带工具安全清理，不装全家桶。',
    intro: '清理的目的不是“删得越多越好”，而是在不碰个人文件的前提下，把临时缓存和长期不用的大文件找出来。',
    tips: ['先清临时文件，再处理下载和回收站', '不确定的项目不要勾，别点「全选」', '存储感知打开后，就让它按计划自动打扫'],
  },
  {
    slug: 'tools',
    name: '常用工具',
    icon: '🧰',
    summary: '卸载软件、管理开机启动、连接打印机、截图录屏。',
    intro: 'Windows 11 自带的工具已经能解决大部分日常问题：卸载软件、管理开机自启、截图、压缩文件。这里教你把它们用对，而不是下载来路不明的“管家”。',
    tips: ['卸载软件只从「设置 → 应用」或官方卸载入口走', '不认识的开机启动项先禁用，不要直接删文件', '需要第三方工具时，只从官网下载'],
  },
  {
    slug: 'commands',
    name: '命令',
    icon: '⌨️',
    summary: '不用怕黑框框：常用命令一条条讲清，复制粘贴就能用。',
    intro: '有些问题用设置界面绕来绕去，用一条命令反而最快。这一栏只收新手真正用得上的命令，每条都写清用途、怎么打开、结果怎么看、什么时候别用。',
    tips: ['先看清命令再回车，不懂的不要随便加参数', '需要管理员权限时，看窗口标题有没有“管理员”', '执行系统修复命令前，先保存好正在编辑的文件'],
  },
  {
    slug: 'network',
    name: '网络',
    icon: '🌐',
    summary: 'Wi-Fi 连不上、网页打不开、网速慢，按步骤排查。',
    intro: '网络问题八成出在“开关、密码、路由器、DNS”这几处。按“从近到远”的顺序排查，比反复重启更省时间。',
    tips: ['先看别的设备能不能上网，判断是电脑还是路由器的问题', '改路由器设置前，记下原来的参数或拍照', '不要随便下载“免费加速器”“网络修复大师”'],
  },
  {
    slug: 'backup',
    name: '备份',
    icon: '🛡️',
    summary: '文件备份、误删找回、系统还原点、重装前的准备，把重要东西留住。',
    intro: '清理和折腾之前，最重要的事是先备份。这里讲清“同步”和“备份”的区别，以及 Windows 11 里哪些工具能保住你的文件。',
    tips: ['重要文件至少留两份：电脑一份，U 盘/移动硬盘或云盘一份', '在清理或重装系统前，先确认备份能打开', '系统还原点不是文件备份，它救的是系统设置和驱动'],
  },
];

export const PC_ARTICLES: PcArticleMeta[] = [
  {
    slug: 'c-drive',
    category: 'cleanup',
    title: 'C 盘红了怎么办？Windows 11 磁盘清理新手指南',
    description: '手把手带新手清理 Windows 11 的 C 盘：看懂存储页面、删除临时文件、开启存储感知、处理清理建议，并说明哪些选项不能乱勾。配真实设置截图，照着做就行。',
    href: '/computer/cleanup/c-drive/',
    date: '2026-12-23',
    minutes: 10,
    level: '新手友好',
    risk: '低风险',
    tags: ['C盘清理', '存储感知', 'Windows 11'],
    featured: true,
  },
  {
    slug: 'first-setup',
    category: 'system',
    title: '新电脑先调这 6 个 Windows 11 设置，用起来顺手很多',
    description: '系统更新、存储感知、电源计划、通知与专注、任务栏对齐、默认应用：六个真正影响日常体验的设置，一步步教你怎么改，每一步都配真实截图。',
    href: '/computer/system/first-setup/',
    date: '2026-12-23',
    minutes: 12,
    level: '新手友好',
    risk: '低风险',
    tags: ['Windows 11', '系统设置', '新电脑'],
    featured: true,
  },
  {
    slug: 'uninstall-and-startup',
    category: 'tools',
    title: 'Windows 11 卸载软件与关闭开机自启：新手也能一次做对',
    description: '不装第三方“管家”，用系统自带的「安装的应用」和「启动应用」安全卸载软件、关掉偷偷开机启动的程序，顺便认识文件资源管理器里的扩展名显示。',
    href: '/computer/tools/uninstall-and-startup/',
    date: '2026-12-23',
    minutes: 9,
    level: '新手友好',
    risk: '低风险',
    tags: ['卸载软件', '启动应用', '常用工具'],
    featured: true,
  },
  {
    slug: 'beginner-commands',
    category: 'commands',
    title: '新手也能用的 10 个 Windows 命令：ping、ipconfig、sfc 一次讲清',
    description: '遇到网络问题、系统文件损坏时，不再只会重启。每条命令都说清什么时候用、怎么打开、结果怎么看，还标出了新手千万别乱用的命令。',
    href: '/computer/commands/beginner-commands/',
    date: '2026-12-23',
    minutes: 11,
    level: '新手友好',
    risk: '中低风险',
    tags: ['CMD', 'PowerShell', '网络命令'],
    featured: true,
  },
  {
    slug: 'wifi-troubleshooting',
    category: 'network',
    title: 'Wi-Fi 连不上、网页打不开？先按这 6 步排查',
    description: '从确认 Wi-Fi 开关到检查 IP 和 DNS，一步步定位问题。每一步都告诉你“看到什么说明正常”“不正常时先做什么”，并配真实设置截图。',
    href: '/computer/network/wifi-troubleshooting/',
    date: '2026-12-23',
    minutes: 10,
    level: '新手友好',
    risk: '低风险',
    tags: ['Wi-Fi', '网络排查', 'ipconfig'],
    featured: true,
  },
  {
    slug: 'backup-and-restore',
    category: 'backup',
    title: 'Windows 11 备份与还原：重要文件不丢失的 3 层保险',
    description: 'OneDrive 同步、Windows 备份、系统还原点分别保护什么？用新手能懂的方式讲清楚，并手把手设置，配真实设置截图。',
    href: '/computer/backup/backup-and-restore/',
    date: '2026-12-23',
    minutes: 10,
    level: '新手友好',
    risk: '低风险',
    tags: ['文件备份', '系统还原', 'OneDrive'],
    featured: true,
  },
  {
    slug: 'display-eye-care',
    category: 'system',
    title: '屏幕看久了眼睛干涩？Windows 11 显示与护眼设置一步步调',
    description: '亮度、夜间模式、缩放、分辨率、深色模式、文字大小：用 Windows 11 自带设置把屏幕调得顺眼，每步配真实截图，随时能改回来。',
    href: '/computer/system/display-eye-care/',
    date: '2026-12-23',
    minutes: 9,
    level: '新手友好',
    risk: '低风险',
    tags: ['护眼', '屏幕设置', '夜间模式'],
  },
  {
    slug: 'save-locations',
    category: 'cleanup',
    title: '把新文件默认存到 D 盘：Windows 11 保存位置修改指南',
    description: '用「保存新内容的地方」把新应用、文档、音乐、照片视频的默认位置改到 D 盘，减少 C 盘越用越满；讲清旧文件不会自动搬走，配真实截图。',
    href: '/computer/cleanup/save-locations/',
    date: '2026-12-23',
    minutes: 8,
    level: '新手友好',
    risk: '低风险',
    tags: ['D盘', '保存位置', 'C盘减负'],
  },
  {
    slug: 'task-manager',
    category: 'tools',
    title: '电脑卡了先别急着重启：任务管理器新手使用指南',
    description: '用 Ctrl+Shift+Esc 打开任务管理器，看懂 CPU、内存、磁盘、网络四个数字，安全结束卡住的程序，误关资源管理器还能这样恢复。配真实截图。',
    href: '/computer/tools/task-manager/',
    date: '2026-12-23',
    minutes: 10,
    level: '新手友好',
    risk: '中低风险',
    tags: ['任务管理器', '电脑卡顿', '结束进程'],
  },
  {
    slug: 'win-r-shortcuts',
    category: 'commands',
    title: 'Win+R 运行框怎么用：12 个新手常用入口一次记清',
    description: '按 Win+R 输入程序名就能快速打开记事本、计算器、任务管理器、系统版本等；附 12 个安全入口表、哪些命令千万别输，配真实运行窗口截图。',
    href: '/computer/commands/win-r-shortcuts/',
    date: '2026-12-23',
    minutes: 8,
    level: '新手友好',
    risk: '低风险',
    tags: ['Win+R', '运行框', '快捷入口'],
  },
  {
    slug: 'phone-hotspot',
    category: 'network',
    title: '手机流量怎么给电脑用？Windows 11 移动热点与手机热点全指南',
    description: '电脑开移动热点给手机、手机开个人热点给电脑、USB 共享网络三种方式都讲清楚；含连不上、能连但打不开网页的排查，配真实设置截图。',
    href: '/computer/network/phone-hotspot/',
    date: '2026-12-23',
    minutes: 10,
    level: '新手友好',
    risk: '低风险',
    tags: ['移动热点', '手机热点', 'USB共享'],
  },
  {
    slug: 'security-basics',
    category: 'system',
    title: '新手防骗与电脑安全：弹窗广告、乱装软件、钓鱼链接一次防住',
    description: '不装“管家”，用 Windows 自带的 Windows 安全中心、隐私设置和下载习惯防住常见骗局：清理弹窗广告、查杀可疑程序、关掉广告推荐，配真实设置截图。',
    href: '/computer/system/security-basics/',
    date: '2026-12-24',
    minutes: 10,
    level: '新手友好',
    risk: '低风险',
    tags: ['安全防骗', 'Windows 安全中心', '弹窗广告'],
    featured: true,
  },
  {
    slug: 'sound-troubleshooting',
    category: 'system',
    title: '电脑没声音、麦克风没声音？Windows 11 声音问题按这 6 步排查',
    description: '从音量静音、输出设备选错、音量合成器到麦克风权限，一步步找到“没声音”的原因。每步都告诉你看到什么算正常，配真实声音设置截图。',
    href: '/computer/system/sound-troubleshooting/',
    date: '2026-12-24',
    minutes: 9,
    level: '新手友好',
    risk: '低风险',
    tags: ['没声音', '麦克风', '音量合成器'],
    featured: true,
  },
  {
    slug: 'printer-setup',
    category: 'tools',
    title: '打印机连不上、打印没反应？Windows 11 添加与排查打印机指南',
    description: '先分清实体打印机、Microsoft Print to PDF 和 OneNote，再一步步添加打印机、选对默认打印机、打印测试页，并排查卡纸、脱机、打印没反应。配真实设置截图。',
    href: '/computer/tools/printer-setup/',
    date: '2026-12-24',
    minutes: 10,
    level: '新手友好',
    risk: '低风险',
    tags: ['打印机', '打印测试页', 'Windows 11'],
    featured: true,
  },
  {
    slug: 'screenshot-record',
    category: 'tools',
    title: '截图、录屏不用装软件：Windows 11 截图工具和 Game Bar 新手教程',
    description: 'Win+Shift+S 截图、Win+PrtScn 全屏保存、截图工具改图和录屏、Win+G 打开 Game Bar：Windows 11 自带截图录屏功能一次讲清，配真实界面截图。',
    href: '/computer/tools/screenshot-record/',
    date: '2026-12-24',
    minutes: 9,
    level: '新手友好',
    risk: '低风险',
    tags: ['截图', '录屏', 'Game Bar'],
    featured: true,
  },
  {
    slug: 'recover-deleted-files',
    category: 'backup',
    title: '文件误删了怎么办？Windows 11 找回文件的 4 个靠谱办法',
    description: '误删文件后先别往那个盘写东西。先看回收站、OneDrive 回收站、文件历史/Windows 备份，再了解系统还原点和第三方恢复工具的风险，配真实回收站与恢复界面截图。',
    href: '/computer/backup/recover-deleted-files/',
    date: '2026-12-24',
    minutes: 10,
    level: '新手友好',
    risk: '中低风险',
    tags: ['误删恢复', '回收站', '系统还原'],
    featured: true,
  },
];

export function getCategory(slug: string): PcCategory | undefined {
  return PC_CATEGORIES.find((item) => item.slug === slug);
}

export function getArticlesByCategory(slug: string): PcArticleMeta[] {
  return PC_ARTICLES.filter((item) => item.category === slug);
}

export function getArticle(category: string, slug: string): PcArticleMeta | undefined {
  return PC_ARTICLES.find((item) => item.category === category && item.slug === slug);
}
