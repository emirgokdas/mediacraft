import json, sys
sys.path.insert(0, 'scripts-dev')
from content4 import UI, PLAT, platform_page, general_page
def ts(obj, ind):
    return ('\n' + ' ' * ind).join(json.dumps(obj, ensure_ascii=False, indent=2).split('\n'))
for lang in UI:
    p = f'src/i18n/{lang}.ts'; s = open(p).read()
    assert 'pfp:' not in s
    k = s.index('\n  },\n  legal:')
    pages = {'pfp': general_page(lang), **{f'pfp_{x}': platform_page(lang, x) for x in PLAT}}
    s = s[:k] + ''.join(f"\n    {key}: {ts(v, 4)}," for key, v in pages.items()) + s[k:]
    k = s.index('\n  img: {')
    s = s[:k] + f"\n  pfp: {ts(UI[lang], 2)}," + s[k:]
    open(p, 'w').write(s)
print('ok')
