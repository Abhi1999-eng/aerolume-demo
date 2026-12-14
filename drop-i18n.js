// Copy for the story page in each language. English is the source;
// Chinese and Japanese are translations of it and should be checked by a native speaker.
//
// Headlines are lists of word chunks that animate in one by one; '|' is a line break.
// Each part entry is [name, description, [[label, value] x3]].
// The boot screen's lines live in drop.html, since they show before this module loads.

export const LANGS = {
  en: { html: 'en', label: 'EN' },
  zh: { html: 'zh-Hans', label: '中文' },
  ja: { html: 'ja', label: '日本語' },
};

export const L10N = {
  en: {
    description: 'A concept site by Scaleqode. Aerolume is a made-up aircraft maker: follow the AL-7 from drawing to drop.',
    hudAlt: 'ALT', hudVel: 'VEL', hudTime: 'T', unitM: 'm', unitMs: 'm/s',
    scanOff: 'SCAN · OFF', scanLive: 'SCAN · LIVE', focus: 'FOCUS', liveZoom: 'LIVE ZOOM',
    ariaLang: 'Language', ariaTimeline: 'Story timeline', ariaIntro: 'Introduction', ariaPart: 'Part details', ariaParts: 'Payload parts',
    codes: { nose: 'ARROWHEAD', sensor: 'WHISPER', telemetry: 'LANTERN', power: 'EMBER', core: 'CLASSIFIED', cradle: 'SPINE', shell: 'SHELL', tail: 'FEATHERS', lug: 'TALON' },
    title: 'Aerolume AL-7 | Drawn, Tooled, Flown (a concept by Scaleqode)',
    op: 'DRAWN · TOOLED · FLOWN',
    eyebrow: 'Aerolume · Unmanned systems under one roof',
    hero: ['Drawn', 'on', 'paper.', '|', 'Proven', 'in', 'the', 'air.'],
    finale: ['Built', 'to', 'stay', 'up.', '|', 'Made', 'to', 'land', 'true.'],
    tagline: 'Built to stay up.',
    ctaCapabilities: 'See the AL-7 specs',
    ctaTeam: 'Enquire (it is a concept)',
    replay: '↺ Replay the story',
    disclaimer: 'A concept by Scaleqode. Aerolume and the AL-7 are made up, and the payload is illustrative. Aerial footage: Pexels.',
    cue: 'Scroll to begin',
    partsHint: 'Hover any part · or pick one',
    ch: [
      { name: 'The Question', mega: 'Question', title: 'It started with a question about distance.', body: [
        'How far can a small aircraft go, and how long can it stay, if every part of it is drawn for that one job?',
        'Most aircraft this size are bought in pieces and bolted together. Aerolume wanted to draw the whole thing.',
        'That meant owning the shape, the tooling and the systems, and living with every mistake in all three.',
        'This page follows one aircraft from that question down to the ground.'] },
      { name: 'The Drawing', mega: 'Drawing', title: 'Before there is an aircraft, there is a file.', body: [
        'The AL-7 exists first as a model: a swept wing, two tip fins and an engine at the back, pushing.',
        'Every curve in that file becomes a mold, and every mold becomes a part. So the file is where the arguments happen.',
        'A prototype is a question asked in carbon fibre. Most of them answer no.',
        'The ones that answer yes become the next file.'] },
      { name: 'The Build', mega: 'Build', title: 'Each airframe should look like the last one.', body: [
        'One good aircraft is a prototype. Ten identical ones are a product.',
        'Molds are cut from the design data, the composite is laid by hand, and each part is measured against the model it came from.',
        'When a part disagrees with the file, the file wins and the part goes back.',
        'The building is slow so that the flying can be boring.'] },
      { name: 'Under One Roof', mega: 'Roof', title: 'What sits under one roof.', body: [
        'The AL-7 is one aircraft. The things that made it can make others.',
        'Each of these is done in-house, from the first sketch to the last test.'],
        list: ['Long-endurance fixed-wing UAVs', 'Towed rail launch systems', 'Sensor and payload integration', 'Composite tooling and molds', 'Ground control and telemetry'],
        cta: 'See the AL-7 specs' },
      { name: 'The Point', mega: 'Range', title: 'Range is the whole point.', body: [
        'Hours in the air turn into hours saved on the ground.',
        'Everything on the AL-7 is weighed against one question: does it let the aircraft stay up longer, or see more while it is there?',
        'If it does neither, it does not go on.'] },
      { name: 'The Next File', mega: 'Next', title: 'The next file is already open.', body: [
        'Every flight writes something back into the drawing.',
        'The AL-7 on this page will not be the last version of itself.',
        'Aerolume is a concept by Scaleqode, and so is everything you just scrolled through.'] },
    ],
    parts: {
      nose: ['Nose fairing', 'Ceramic-composite nose cone. It meets the air first, takes the heat, and keeps the forward sensor window clean all the way down.', [['Material', 'Ceramic'], ['Mass', '6.2 kg'], ['Skin temp', '410 °C']]],
      sensor: ['Ground-sense ring', 'Six small radar heads in a ring. They read height above ground and stream it up to the AL-7 for the record.', [['Heads', '6'], ['Update', '200 Hz'], ['Range', '3 km']]],
      telemetry: ['Telemetry bay', 'The payload’s voice. Spin, attitude, temperature and position, sent to the AL-7 forty times a second.', [['Link', 'Encrypted'], ['Rate', '40 Hz'], ['Channels', '12']]],
      power: ['Power cell stack', 'Seven cells that keep every sensor alive for the fall, and not a second longer.', [['Cells', '7'], ['Runtime', '240 s'], ['Bus', '28 V']]],
      core: ['Sealed core', 'Sealed vessel at the heart of the payload. The scan shows its outline and nothing else. Even this page does not know what is inside.', [['Access', 'None'], ['Clearance', 'L-5'], ['Contents', '████']]],
      cradle: ['Shock cradle', 'Three titanium rails and two rings that hold every module in line through release, spin and buffeting.', [['Rails', '3'], ['Material', 'Ti-6Al'], ['Rated', '40 g']]],
      shell: ['Outer casing', 'Two-piece steel-composite casing. In the scan it opens like a book. In reality it never opens at all.', [['Pieces', '2'], ['Length', '3.2 m'], ['Finish', 'Matte']]],
      tail: ['Tail fin assembly', 'Four fins and a box ring. They keep the payload nose-down and give it a slow, steady spin.', [['Fins', '4'], ['Spin', '1.5 rev/s'], ['Ring', 'Ø 1.2 m']]],
      lug: ['Release lug', 'The single hook that holds the payload to the AL-7’s pylon. Opened at T+00:00 and never used again.', [['Rated', '50 kg'], ['Opened', 'T+00:00'], ['Reuse', 'None']]],
    },
  },

  zh: {
    description: 'Scaleqode 制作的概念网站。Aerolume 是一家虚构的飞行器公司：跟随 AL-7，从图纸到投放。',
    hudAlt: '高度', hudVel: '速度', hudTime: '时间', unitM: '米', unitMs: '米/秒',
    scanOff: '扫描 · 关闭', scanLive: '扫描 · 实时', focus: '聚焦', liveZoom: '实时放大',
    ariaLang: '语言', ariaTimeline: '故事时间线', ariaIntro: '简介', ariaPart: '部件详情', ariaParts: '载荷部件',
    codes: { nose: '箭头', sensor: '低语', telemetry: '灯笼', power: '余烬', core: '机密', cradle: '脊梁', shell: '甲壳', tail: '羽翼', lug: '利爪' },
    title: 'Aerolume AL-7 | 设计 · 制造 · 飞行（Scaleqode 概念作品）',
    op: '设计 · 制造 · 飞行',
    eyebrow: 'Aerolume · 无人系统，一个屋檐下完成',
    hero: ['始于图纸，', '|', '成于蓝天。'],
    finale: ['为留空而造，', '|', '为精准而生。'],
    tagline: '为留空而造。',
    ctaCapabilities: '查看 AL-7 参数',
    ctaTeam: '咨询（这是概念作品）',
    replay: '↺ 重新播放',
    disclaimer: 'Scaleqode 概念作品。Aerolume 与 AL-7 均为虚构，所示载荷仅为示意。航拍素材：Pexels。',
    cue: '向下滚动开始',
    partsHint: '悬停任意部件 · 或直接选择',
    ch: [
      { name: '问题', mega: '问题', title: '一切始于一个关于距离的问题。', body: [
        '如果每个部件都只为一件事而设计，一架小型飞行器能飞多远、能停留多久？',
        '这种尺寸的飞行器，大多是买来零件再拼装起来。Aerolume 想把整架飞机自己画出来。',
        '这意味着要掌握外形、模具和系统，并为三者中的每一个错误负责。',
        '这一页，跟随一架飞机，从那个问题一直到落地。'] },
      { name: '图纸', mega: '图纸', title: '先有文件，才有飞机。', body: [
        'AL-7 最初只是一个模型：后掠翼、两片翼尖垂尾，以及一台在尾部推进的发动机。',
        '文件里的每一条曲线都会变成模具，每一副模具都会变成零件。所以，争论都发生在文件里。',
        '原型机是用碳纤维提出的问题。大多数的回答是“不行”。',
        '回答“行”的，成为下一版文件。'] },
      { name: '制造', mega: '制造', title: '每一架机身，都应该和上一架一样。', body: [
        '一架好飞机是原型机。十架一模一样的，才是产品。',
        '模具直接由设计数据加工，复合材料手工铺层，每个零件都要与它来源的模型逐一比对。',
        '当零件与文件不一致时，以文件为准，零件返工。',
        '慢慢地造，是为了让飞行变得平淡无奇。'] },
      { name: '一个屋檐下', mega: '自研', title: '一个屋檐下能做什么。', body: [
        'AL-7 只是一架飞机。造出它的能力，也能造出别的。',
        '以下每一项，从第一张草图到最后一次测试，都在内部完成。'],
        list: ['长航时固定翼无人机', '牵引式导轨发射系统', '传感器与载荷集成', '复合材料模具', '地面控制与遥测'],
        cta: '查看 AL-7 参数' },
      { name: '要义', mega: '航程', title: '航程，就是全部的意义。', body: [
        '在空中多停留的每一小时，都是地面上省下的时间。',
        'AL-7 上的每样东西都要回答同一个问题：它能让飞机飞得更久，或在空中看得更多吗？',
        '两样都做不到，就不装上去。'] },
      { name: '下一版', mega: '下一版', title: '下一版文件，已经打开。', body: [
        '每一次飞行，都会把一些东西写回图纸。',
        '这一页上的 AL-7，不会是它的最后一个版本。',
        'Aerolume 是 Scaleqode 的概念作品，你刚刚滚动看过的一切也是。'] },
    ],
    parts: {
      nose: ['头锥整流罩', '陶瓷复合材料头锥。它最先迎风、承受高温，并在整个下落过程中保持前视传感器窗口清洁。', [['材料', '陶瓷'], ['质量', '6.2 kg'], ['表面温度', '410 °C']]],
      sensor: ['近地感应环', '六个小型雷达探头围成一圈，测量离地高度，并实时传回 AL-7 记录。', [['探头', '6'], ['刷新率', '200 Hz'], ['量程', '3 km']]],
      telemetry: ['遥测舱', '载荷的“声音”。自旋、姿态、温度和位置，每秒 40 次发送给 AL-7。', [['链路', '加密'], ['速率', '40 Hz'], ['通道', '12']]],
      power: ['电池组', '七个电池单元，在整个下落过程中为所有传感器供电，一秒不多。', [['单元', '7'], ['续航', '240 s'], ['总线', '28 V']]],
      core: ['密封核心', '位于载荷中心的密封容器。扫描只能显示它的轮廓，别无其他。就连这个页面也不知道里面是什么。', [['权限', '无'], ['密级', 'L-5'], ['内容', '████']]],
      cradle: ['减震支架', '三根钛合金导轨和两个环，在释放、自旋和颠簸中让所有模块保持对齐。', [['导轨', '3'], ['材料', 'Ti-6Al'], ['额定', '40 g']]],
      shell: ['外壳', '两件式钢复合外壳。在扫描中它像书一样打开；现实中它从不打开。', [['部件', '2'], ['长度', '3.2 m'], ['表面', '哑光']]],
      tail: ['尾翼组件', '四片尾翼加一个箱形环，让载荷保持头部朝下，并缓慢、稳定地自旋。', [['尾翼', '4'], ['转速', '1.5 rev/s'], ['环径', 'Ø 1.2 m']]],
      lug: ['释放挂钩', '将载荷固定在 AL-7 挂架上的唯一挂钩。在 T+00:00 打开，此后不再使用。', [['额定', '50 kg'], ['打开', 'T+00:00'], ['复用', '无']]],
    },
  },

  ja: {
    description: 'Scaleqode によるコンセプトサイト。Aerolume は架空の機体メーカーです。AL-7 を図面から投下まで追いかけます。',
    hudAlt: '高度', hudVel: '速度', hudTime: '時間', unitM: 'm', unitMs: 'm/s',
    scanOff: 'スキャン · オフ', scanLive: 'スキャン · ライブ', focus: 'フォーカス', liveZoom: 'ライブズーム',
    ariaLang: '言語', ariaTimeline: 'ストーリーのタイムライン', ariaIntro: 'イントロダクション', ariaPart: 'パーツの詳細', ariaParts: 'ペイロードのパーツ',
    codes: { nose: 'アローヘッド', sensor: 'ウィスパー', telemetry: 'ランタン', power: 'エンバー', core: '機密', cradle: 'スパイン', shell: 'シェル', tail: 'フェザー', lug: 'タロン' },
    title: 'Aerolume AL-7 | 描き、作り、飛ばす（Scaleqode のコンセプト）',
    op: '描く · 作る · 飛ばす',
    eyebrow: 'Aerolume · 無人システムを、ひとつ屋根の下で',
    hero: ['図面で描き、', '|', '空で証明する。'],
    finale: ['飛び続けるために。', '|', '正確に降りるために。'],
    tagline: '飛び続けるために。',
    ctaCapabilities: 'AL-7 の仕様を見る',
    ctaTeam: 'お問い合わせ（コンセプトです）',
    replay: '↺ もう一度再生',
    disclaimer: 'Scaleqode のコンセプトです。Aerolume と AL-7 は架空のもので、ペイロードはイメージです。空撮映像：Pexels。',
    cue: 'スクロールして開始',
    partsHint: 'パーツにホバー · または選択',
    ch: [
      { name: '問い', mega: '問い', title: 'すべては、距離についての問いから始まった。', body: [
        'すべての部品をひとつの役目のために描いたら、小さな機体はどこまで飛べて、どれだけ留まれるのか。',
        'このサイズの機体の多くは、部品を買って組み立てたものです。Aerolume は機体のすべてを自分で描きたかった。',
        'それは形も、型も、システムも自分で持ち、その三つすべての失敗を引き受けるということでした。',
        'このページは、一機の機体をその問いから地上まで追いかけます。'] },
      { name: '図面', mega: '図面', title: '機体より先に、ファイルがある。', body: [
        'AL-7 は、まずモデルとして存在します。後退翼、二枚の翼端フィン、そして後ろから押すエンジン。',
        'ファイルの曲線はすべて型になり、型はすべて部品になる。だから議論はファイルの中で起こります。',
        '試作機は、カーボンで投げかける問いです。ほとんどの答えは「ノー」。',
        '「イエス」と答えたものが、次のファイルになります。'] },
      { name: '製造', mega: '製造', title: 'どの機体も、前の一機と同じであるべきだ。', body: [
        '良い機体が一機なら、それは試作機。同じものが十機そろって、はじめて製品になる。',
        '型は設計データから削り出し、複合材は手で積層し、部品はすべて元のモデルと照合します。',
        '部品とファイルが食い違えば、ファイルが正しい。部品は作り直しです。',
        'ゆっくり作るのは、飛ぶことを退屈にするためです。'] },
      { name: 'ひとつ屋根の下', mega: '内製', title: 'ひとつ屋根の下にあるもの。', body: [
        'AL-7 は一機の機体にすぎません。それを作った力は、ほかのものも作れます。',
        'ここにあるものはすべて、最初のスケッチから最後の試験まで社内で行います。'],
        list: ['長時間滞空型の固定翼 UAV', '牽引式レール発射システム', 'センサーとペイロードの統合', '複合材の型と治具', '地上管制とテレメトリー'],
        cta: 'AL-7 の仕様を見る' },
      { name: '要点', mega: '航続', title: '航続距離こそが、すべての要点。', body: [
        '空に一時間長くいることは、地上で一時間を節約することです。',
        'AL-7 に載るものはすべて、ひとつの問いで量られます。機体をより長く飛ばすか、より多くを見せるか。',
        'どちらでもなければ、載せません。'] },
      { name: '次のファイル', mega: '次へ', title: '次のファイルは、もう開いている。', body: [
        'すべての飛行が、何かを図面に書き戻します。',
        'このページの AL-7 が、最後のバージョンになることはありません。',
        'Aerolume は Scaleqode のコンセプトであり、いまスクロールしたものもすべてそうです。'] },
    ],
    parts: {
      nose: ['ノーズフェアリング', 'セラミック複合材のノーズコーン。最初に空気を受けて熱に耐え、落下中ずっと前方センサー窓をクリアに保ちます。', [['材料', 'セラミック'], ['質量', '6.2 kg'], ['表面温度', '410 °C']]],
      sensor: ['地上検知リング', 'リング状に並ぶ6基の小型レーダー。対地高度を計測し、記録用にAL-7へ送信します。', [['ヘッド', '6'], ['更新', '200 Hz'], ['範囲', '3 km']]],
      telemetry: ['テレメトリーベイ', 'ペイロードの「声」。回転、姿勢、温度、位置を毎秒40回AL-7へ送信します。', [['リンク', '暗号化'], ['レート', '40 Hz'], ['チャンネル', '12']]],
      power: ['パワーセルスタック', '落下の間、すべてのセンサーを動かし続ける7つのセル。それ以上は持ちません。', [['セル', '7'], ['稼働', '240 s'], ['バス', '28 V']]],
      core: ['密閉コア', 'ペイロード中心の密閉容器。スキャンで見えるのは輪郭だけ。このページですら中身を知りません。', [['アクセス', 'なし'], ['機密', 'L-5'], ['内容', '████']]],
      cradle: ['ショッククレードル', '3本のチタンレールと2つのリングが、分離・回転・揺れの中でも全モジュールを一直線に保ちます。', [['レール', '3'], ['材料', 'Ti-6Al'], ['定格', '40 g']]],
      shell: ['外殻', '2ピースの鋼複合ケーシング。スキャンでは本のように開きますが、実際に開くことはありません。', [['パーツ', '2'], ['全長', '3.2 m'], ['仕上げ', 'マット']]],
      tail: ['テールフィン', '4枚のフィンとボックスリングが機首を下に保ち、ゆっくり安定した回転を与えます。', [['フィン', '4'], ['回転', '1.5 rev/s'], ['リング', 'Ø 1.2 m']]],
      lug: ['リリースラグ', 'ペイロードをAL-7のパイロンに固定する唯一のフック。T+00:00に開放され、二度と使われません。', [['定格', '50 kg'], ['開放', 'T+00:00'], ['再使用', 'なし']]],
    },
  },
};
