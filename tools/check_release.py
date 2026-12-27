#!/usr/bin/env python3
"""上线前检查：构建、JS 语法、中英文章节对应、关键修订句、以及不依赖浏览器的基本功能。"""
import json, pathlib, re, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
JS = ['js/course-order.js', 'js/lesson-art.js', 'js/lab.js', 'js/event-time.js', 'js/advanced.js', 'js/star-ch04.js', 'js/star-ch05.js', 'js/star-ch06.js', 'js/star-ch07.js', 'js/star-study.js', 'js/star-pack.js', 'js/teach.js', 'js/practice.js', 'js/lesson-blocks.js', 'js/app.js', 'js/i18n.js', 'js/punycode.js', 'js/config.js', 'js/data.js', 'js/data-en.js']

def fail(msg):
    print('FAIL', msg)
    sys.exit(1)

def run(cmd):
    r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        fail(' '.join(cmd) + '\n' + (r.stdout or '') + (r.stderr or ''))
    return r.stdout

print('build')
run([sys.executable, 'tools/build.py'])

print('syntax')
for name in JS:
    run(['node', '--check', name])

def load(path, assign):
    raw = (ROOT / path).read_text(encoding='utf-8')
    body = raw.split('=', 1)[1].strip().rstrip(';')
    return json.loads(body)['chapters']

zh, en = load('js/data.js', 'SITE_DATA'), load('js/data-en.js', 'SITE_DATA_EN')
if len(zh) != 17 or len(en) != 17:
    fail('expected 17 chapters, got %s %s' % (len(zh), len(en)))
if [c['id'] for c in zh] != [c['id'] for c in en]:
    fail('chapter ids differ')
for a, b in zip(zh, en):
    if len(a['sections']) != len(b['sections']):
        fail('section count %s %s vs %s' % (a['id'], len(a['sections']), len(b['sections'])))
    for sa, sb in zip(a['sections'], b['sections']):
        wa, wb = 'data-widget' in sa['html'], 'data-widget' in sb['html']
        if wa != wb or sa['html'].count('tool-card') != sb['html'].count('tool-card'):
            fail('widget mismatch %s %s / %s' % (a['id'], sa['title'], sb['title']))
for chapters in (zh, en):
    lessons = [lesson for chapter in chapters for lesson in chapter['sections']]
    quizzes = [lesson['html'] for lesson in lessons if 'class="quiz"' in lesson['html']]
    if len(lessons) != 135 or len(quizzes) != 114:
        fail('expected 135 lessons and 114 embedded quizzes')
    if 'class="quiz"' in chapters[11]['sections'][8]['html'] or 'class="quiz"' not in chapters[10]['sections'][7]['html']:
        fail('review choices for Meme and audit quizzes')
    for quiz in quizzes:
        correct = re.search(r'data-correct="([^"]+)"', quiz)
        answers = re.findall(r'data-answer="([^"]+)"', quiz)
        if not correct or answers.count(correct[1]) != 1 or len(set(answers)) != len(answers):
            fail('invalid quiz answer keys')
        if not all(re.search('data-' + attr + '="[^"]+"', quiz) for attr in ('ok', 'bad')):
            fail('missing feedback')
for left, right in zip(zh, en):
    for index, (a, b) in enumerate(zip(left['sections'], right['sections'])):
        if a['html'].count('data-answer=') != b['html'].count('data-answer='):
            fail(f'quiz option count mismatch {left["id"]}/{index}')
print('structure 17 chapters ok')

zh_src = (ROOT / 'content/content.md').read_text(encoding='utf-8')
en_src = (ROOT / 'content/content.en.md').read_text(encoding='utf-8')
zh_data = (ROOT / 'js/data.js').read_text(encoding='utf-8')
en_data = (ROOT / 'js/data-en.js').read_text(encoding='utf-8')
i18n = (ROOT / 'js/i18n.js').read_text(encoding='utf-8')
app = (ROOT / 'js/app.js').read_text(encoding='utf-8')
html = (ROOT / 'index.html').read_text(encoding='utf-8')

need_zh = [
    '具体功能因平台而异',
    '本笔入账，款项足额到账',
    '以后转入的同种代币也可能受影响',
    '收款页要求的 Memo 或 Tag',
    'CoinDesk 披露了 FTX 关联公司 Alameda Research 的资产负债表情况',
    '资金费可能一直吃掉利润（有时也是你收钱）',
    '连接钱包本身一般不会把币转走',
    '15,079 枚 fwDETH（当时约值 3500 万～3600 万美元）',
    '同月 10 日前后',
    '不能保证资产绝对安全',
    '出事时这种币可能被转走很多',
    '陌生人先让你签名、付费或交出助记词，先按骗局来处理',
    '存款人也可能面对坏账、流动性和合约风险',
    '可能获得交易费或奖励',
    '这类工具能帮你查授权、撤授权，但不能保证资产不被盗',
    '#/c/08/4',
]
need_en = [
    'The exact features differ by platform',
    'payment in full',
    'Future deposits of the same token',
    'any required Memo or Tag',
    'CoinDesk reported on the balance sheet of Alameda Research',
    'sometimes you are the one who receives it',
    'Connecting a wallet does not usually move the coins',
    '15,079 fwDETH to a Permit phishing signature (then worth about 35 to 36 million dollars)',
    'Around October 10 of the same month',
    'cannot guarantee that assets are absolutely safe',
    'a large amount of that coin can be moved',
    'If a stranger starts by asking you to sign',
    'Suppliers also face bad debt',
    'may earn trading fees or rewards',
    'These tools can help you check and revoke approvals, but they cannot guarantee the assets will not be stolen',
    'consider moving the remaining assets to an account',
    '#/c/08/4',
]
for s in need_zh:
    if s not in zh_src or s not in zh_data:
        fail('missing Chinese phrase: ' + s)
for s in need_en:
    if s not in en_src or s not in en_data:
        fail('missing English phrase: ' + s)
banned = ['fwdETH', '#/c/08/5', '不收集任何个人信息', 'does not collect any personal information', 'FTX 当时是全球交易量第三', "world's third-largest", 'move assets out first', 'Too many crypto terms', 'e.g. 例子.中国']
blob = zh_src + en_src + zh_data + en_data + i18n
for s in banned:
    if s in blob:
        fail('stale phrase still present: ' + s)
if "e.g. münchen.de or https://münchen.de" not in i18n:
    fail('English Punycode example was not updated')
if "'hero.h1': 'Explore the Web3 Universe'" not in i18n or "'hero.h1': '探索 Web3 宇宙'" not in i18n:
    fail('hero titles')
if "'hero.lead': 'Meet Web3 in 3 minutes with May. No crypto needed.'" not in i18n:
    fail('English opening headline')
if "'hero.cta': '开始第一课'" not in i18n or "'hero.cta2': 'Learning Map'" not in i18n:
    fail('hero buttons')
if 'w3nv-progress-v2' not in app:
    fail('progress key changed')
if "esc(x.label)" not in app or "function hl" not in app:
    fail('search highlighting no longer escapes')
# user search text is escaped before it is wrapped in <mark>
hl = app[app.index('function hl'):app.index('function bindSearch')]
if 'esc(s)' not in hl:
    fail('hl() does not escape the snippet')
assets = re.findall(r'(?:css|js)/[\w.-]+\.(?:css|js)\?v=(\d+)', html)
if not assets or any(v == '20261015171108' for v in assets if True):
    # config.js may stay on the old stamp; data/app/i18n/style must not
    stale = re.findall(r'(css/style\.css|js/(?:data|data-en|i18n|app|punycode)\.js)\?v=20261015171108', html)
    if stale:
        fail('stale cache query on ' + ', '.join(stale))
print('phrases, privacy, cache query ok')

print('punycode')
run(['node', 'tools/test_punycode.js'])
print('all release checks passed')
