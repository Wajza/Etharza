    // ==================== 0. REAL EZ LOGO 3D OBJ DATA (EXACT TOPOLOGY FROM USER FILE) ====================
    const EZ_LOGO_OBJ_DATA = `
o E
v -0.7881813186813188 0.6016236263736263 0.0989010989010989
v -0.5919587912087912 0.49453846153846154 0.0989010989010989
v -0.2960178571428571 0.6466675824175824 0.0989010989010989
v -0.39580219780219783 0.8002239010989011 0.0989010989010989
f 1 2 3 4
v -0.7881813186813188 0.6016236263736263 -0.0989010989010989
v -0.39580219780219783 0.8002239010989011 -0.0989010989010989
v -0.2960178571428571 0.6466675824175824 -0.0989010989010989
v -0.5919587912087912 0.49453846153846154 -0.0989010989010989
f 5 6 7 8
v -0.0034230769230768707 0.9988241758241758 0.0989010989010989
v -0.0000769230769231319 0.7987967032967033 0.0989010989010989
f 9 4 3 10
v -0.0034230769230768707 0.9988241758241758 -0.0989010989010989
v -0.0000769230769231319 0.7987967032967033 -0.0989010989010989
f 11 12 7 6
v 0.003269230769230919 0.5987692307692307 0.0989010989010989
v -0.19623351648351642 0.49311126373626374 0.0989010989010989
f 13 10 3 14
v 0.003269230769230919 0.5987692307692307 -0.0989010989010989
v -0.19623351648351642 0.49311126373626374 -0.0989010989010989
f 15 16 7 12
v -0.39573626373626375 0.38745329670329676 0.0989010989010989
f 17 14 3 2
v -0.39573626373626375 0.38745329670329676 -0.0989010989010989
f 18 8 7 16
v 0.280633241758242 0.6546174450549451 0.0989010989010989
v 0.37695329670329675 0.8080837912087914 0.0989010989010989
f 9 10 19 20
v 0.37695329670329675 0.8080837912087914 -0.0989010989010989
v 0.280633241758242 0.6546174450549451 -0.0989010989010989
f 11 21 22 12
v 0.7573296703296704 0.6173434065934067 0.0989010989010989
v 0.5613434065934064 0.5104381868131869 0.0989010989010989
f 23 20 19 24
v 0.7573296703296704 0.6173434065934067 -0.0989010989010989
v 0.5613434065934064 0.5104381868131869 -0.0989010989010989
f 25 26 22 21
v 0.3653571428571429 0.4035329670329671 0.0989010989010989
v 0.1843131868131869 0.5011510989010989 0.0989010989010989
f 27 24 19 28
v 0.3653571428571429 0.4035329670329671 -0.0989010989010989
v 0.1843131868131869 0.5011510989010989 -0.0989010989
f 29 30 22 26
f 13 28 19 10
f 15 12 22 30
v -0.7881813186813188 0.39009752747252746 0.0989010989010989
v -0.5919553571428573 0.2887362637362638 0.0989010989010989
f 1 31 32 2
v -0.5919553571428573 0.2887362637362638 -0.0989010989010989
v -0.7881813186813188 0.39009752747252746 -0.0989010989010989
f 5 8 33 34
v -0.39572939560439563 0.18737499999999999 0.0989010989010989
f 17 2 32 35
v -0.39572939560439563 0.18737499999999999 -0.0989010989010989
f 18 36 33 8
v -0.3957225274725275 -0.012703296703296769 0.0989010989010989
v -0.5919519230769231 0.0829340659340659 0.0989010989010989
f 37 35 32 38
v -0.3957225274725275 -0.012703296703296769 -0.0989010989010989
v -0.5919519230769231 0.0829340659340659 -0.0989010989010989
f 39 40 33 36
v -0.7881813186813188 0.17857142857142858 0.0989010989010989
f 41 38 32 31
v -0.7881813186813188 0.17857142857142858 -0.0989010989010989
f 42 34 33 40
v -0.19952953296703288 0.08934271978021983 0.0989010989010989
v -0.19953296703296702 0.28437087912087905 0.0989010989010989
f 17 35 43 44
v -0.19953296703296702 0.28437087912087905 -0.0989010989010989
v -0.19952953296703288 0.08934271978021983 -0.0989010989010989
f 18 45 46 36
v -0.0033296703296702996 0.18128846153846148 0.0989010989010989
v -0.0033296703296702996 -0.00868956043956047 0.0989010989010989
f 47 44 43 48
v -0.0033296703296702996 0.18128846153846148 -0.0989010989010989
v -0.0033296703296702996 -0.00868956043956047 -0.0989010989010989
f 49 50 46 45
v -0.0033296703296702996 -0.19866758241758256 0.0989010989010989
v -0.1995260989010989 -0.10568543956043967 0.0989010989010989
f 51 48 43 52
v -0.0033296703296702996 -0.19866758241758256 -0.0989010989010989
v -0.1995260989010989 -0.10568543956043967 -0.0989010989010989
f 53 54 46 50
f 37 52 43 35
f 39 36 46 54
v -0.7881813186813188 -0.019230769230769232 0.0989010989010989
v -0.5919519230769231 -0.11600206043956067 0.0989010989010989
f 41 55 56 38
v -0.5919519230769231 -0.11600206043956067 -0.0989010989010989
v -0.7881813186813188 -0.019230769230769232 -0.0989010989010989
f 42 40 57 58
v -0.3957225274725275 -0.21277335164835148 0.0989010989010989
f 37 38 56 59
v -0.3957225274725275 -0.21277335164835148 -0.0989010989010989
f 39 60 57 40
v -0.3957225274725275 -0.4128434065934065 0.0989010989010989
v -0.5919519230769231 -0.3149381868131869 0.0989010989010989
f 61 59 56 62
v -0.3957225274725275 -0.4128434065934065 -0.0989010989010989
v -0.5919519230769231 -0.3149381868131869 -0.0989010989010989
f 63 64 57 60
v -0.7881813186813188 -0.21703296703296704 0.0989010989010989
f 65 62 56 55
v -0.7881813186813188 -0.21703296703296704 -0.0989010989010989
f 66 58 57 64
v -0.7881813186813188 -0.40792445054945065 0.0989010989010989
v -0.5919601648351649 -0.5068866758241759 0.0989010989010989
f 65 67 68 62
v -0.5919601648351649 -0.5068866758241759 -0.0989010989010989
v -0.7881813186813188 -0.40792445054945065 -0.0989010989010989
f 66 64 69 70
v -0.39573901098901093 -0.6058489010989011 0.0989010989010989
f 61 62 68 71
v -0.39573901098901093 -0.6058489010989011 -0.0989010989010989
f 63 72 69 64
v -0.39575549450549435 -0.7988543956043956 0.0989010989010989
v -0.5919684065934065 -0.6988351648351647 0.0989010989010989
f 73 71 68 74
v -0.39575549450549435 -0.7988543956043956 -0.0989010989010989
v -0.5919684065934065 -0.6988351648351647 -0.0989010989010989
f 75 76 69 72
v -0.7881813186813188 -0.5988159340659343 0.0989010989010989
f 77 74 68 67
v -0.7881813186813188 -0.5988159340659343 -0.0989010989010989
f 78 70 69 76
v -0.19953434065934061 -0.702349587912088 0.0989010989010989
v -0.1995260989010989 -0.5058255494505495 0.0989010989010989
f 61 71 79 80
v -0.1995260989010989 -0.5058255494505495 -0.0989010989010989
v -0.19953434065934061 -0.702349587912088 -0.0989010989010989
f 63 81 82 72
v -0.0033296703296702996 -0.5988076923076924 0.0989010989010989
v -0.0033296703296702996 -0.7988502747252748 0.0989010989010989
f 83 80 79 84
v -0.0033296703296702996 -0.5988076923076924 -0.0989010989010989
v -0.0033296703296702996 -0.7988502747252748 -0.0989010989010989
f 85 86 82 81
v -0.0033296703296702996 -0.9988928571428571 0.0989010989010989
v -0.19954258241758233 -0.8988736263736266 0.0989010989010989
f 87 84 79 88
v -0.0033296703296702996 -0.9988928571428571 -0.0989010989010989
v -0.19954258241758233 -0.8988736263736266 -0.0989010989010989
f 89 90 82 86
f 73 88 79 71
f 75 72 82 90
f 1 4 6 5
f 4 9 11 6
f 13 14 16 15
f 14 17 18 16
f 9 20 21 11
f 23 24 26 25
f 20 23 25 21
f 27 28 30 29
f 24 27 29 26
f 28 13 15 30
f 31 1 5 34
f 41 31 34 42
f 17 44 45 18
f 47 48 50 49
f 44 47 49 45
f 51 52 54 53
f 48 51 53 50
f 52 37 39 54
f 55 41 42 58
f 37 59 60 39
f 59 61 63 60
f 65 55 58 66
f 67 65 66 70
f 73 74 76 75
f 77 67 70 78
f 74 77 78 76
f 61 80 81 63
f 83 84 86 85
f 80 83 85 81
f 87 88 90 89
f 84 87 89 86
f 88 73 75 90
o Z
v 0.05122802197802211 -0.20517857142857127 0.0989010989010989
v 0.21998214285714277 -0.12276236263736277 0.0989010989010989
v 0.23325139423076935 0.07797812500000009 0.0989010989010989
v 0.05122802197802211 -0.01552197802197796 0.0989010989010989
f 91 92 93 94
v 0.05122802197802211 -0.20517857142857127 -0.0989010989010989
v 0.05122802197802211 -0.01552197802197796 -0.0989010989010989
v 0.23325139423076935 0.07797812500000009 -0.0989010989010989
v 0.21998214285714277 -0.12276236263736277 -0.0989010989010989
f 95 96 97 98
v 0.05122802197802211 0.17413461538461536 0.0989010989010989
v 0.24652064560439596 0.27871861263736264 0.0989010989010989
f 99 94 93 100
v 0.05122802197802211 0.17413461538461536 -0.0989010989010989
v 0.24652064560439596 0.27871861263736264 -0.0989010989010989
f 101 102 97 96
v 0.44181326923076947 0.38330260989010995 0.0989010989010989
v 0.4152747664835166 0.17147822802197799 0.0989010989010989
f 103 100 93 104
v 0.44181326923076947 0.38330260989010995 -0.0989010989010989
v 0.4152747664835166 0.17147822802197799 -0.0989010989010989
f 105 106 97 102
v 0.38873626373626374 -0.04034615384615394 0.0989010989010989
f 107 104 93 92
v 0.38873626373626374 -0.04034615384615394 -0.0989010989010989
f 108 98 97 106
v 0.6017280425824176 0.2605158997252747 0.0989010989010989
v 0.614997293956044 0.4760469093406593 0.0989010989010989
f 103 104 109 110
v 0.614997293956044 0.4760469093406593 -0.0989010989010989
v 0.6017280425824176 0.2605158997252747 -0.0989010989010989
f 105 111 112 106
v 0.7881813186813188 0.5687912087912088 0.0989010989010989
v 0.7881813186813188 0.34955357142857146 0.0989010989010989
f 113 110 109 114
v 0.7881813186813188 0.5687912087912088 -0.0989010989010989
v 0.7881813186813188 0.34955357142857146 -0.0989010989010989
f 115 116 112 111
v 0.7881813186813188 0.13031593406593409 0.0989010989010989
v 0.5884587912087914 0.044984890109890145 0.0989010989010989
f 117 114 109 118
v 0.7881813186813188 0.13031593406593409 -0.0989010989010989
v 0.5884587912087914 0.044984890109890145 -0.0989010989010989
f 119 120 112 116
f 107 118 109 104
f 108 106 112 120
v 0.21927609890109895 -0.3227239010989011 0.0989010989010989
v 0.43262500000000004 -0.22376510989010967 0.0989010989010989
f 107 121 122 118
v 0.43262500000000004 -0.22376510989010967 -0.0989010989010989
v 0.21927609890109895 -0.3227239010989011 -0.0989010989010989
f 108 120 123 124
v 0.6459739010989011 -0.12480631868131857 0.0989010989010989
f 117 118 122 125
v 0.6459739010989011 -0.12480631868131857 -0.0989010989010989
f 119 126 123 120
v 0.5037664835164835 -0.3799285714285714 0.0989010989010989
v 0.27679120879120866 -0.49251510989010977 0.0989010989010989
f 127 125 122 128
v 0.5037664835164835 -0.3799285714285714 -0.0989010989010989
v 0.27679120879120866 -0.49251510989010977 -0.0989010989010989
f 129 130 123 126
v 0.049815934065934174 -0.6051016483516483 0.0989010989010989
f 131 128 122 121
v 0.049815934065934174 -0.6051016483516483 -0.0989010989010989
f 132 124 123 130
v 0.05092582417582427 -0.8019917582417582 0.0989010989010989
v 0.2616644574175822 -0.695215989010989 0.0989010989010989
f 131 133 134 128
v 0.2616644574175822 -0.695215989010989 -0.0989010989010989
v 0.05092582417582427 -0.8019917582417582 -0.0989010989010989
f 132 130 135 136
v 0.47240309065934083 -0.5884402197802197 0.0989010989010989
f 127 128 134 137
v 0.47240309065934083 -0.5884402197802197 -0.0989010989010989
f 129 138 135 130
v 0.4410396978021978 -0.796951868131868 0.0989010989010989
v 0.2465377060439561 -0.897916868131868 0.0989010989010989
f 139 137 134 140
v 0.4410396978021978 -0.796951868131868 -0.0989010989010989
v 0.2465377060439561 -0.897916868131868 -0.0989010989010989
f 141 142 135 138
v 0.05203571428571437 -0.9988818681318681 0.0989010989010989
f 143 140 134 133
v 0.05203571428571437 -0.9988818681318681 -0.0989010989010989
f 144 136 135 142
v 0.6297393200549452 -0.5083093956043954 0.0989010989010989
v 0.6459560439560438 -0.30920192307692296 0.0989010989010989
f 127 137 145 146
v 0.6459560439560438 -0.30920192307692296 -0.0989010989010989
v 0.6297393200549452 -0.5083093956043954 -0.0989010989010989
f 129 147 148 138
v 0.7881456043956043 -0.23847527472527458 0.0989010989010989
v 0.7870755494505495 -0.42817857142857135 0.0989010989010989
f 149 146 145 150
v 0.7881456043956043 -0.23847527472527458 -0.0989010989010989
v 0.7870755494505495 -0.42817857142857135 -0.0989010989010989
f 151 152 148 147
v 0.7860054945054945 -0.6178818681318681 0.0989010989010989
v 0.6135225961538462 -0.7074168681318681 0.0989010989010989
f 153 150 145 154
v 0.7860054945054945 -0.6178818681318681 -0.0989010989010989
v 0.6135225961538462 -0.7074168681318681 -0.0989010989010989
f 155 156 148 152
f 139 154 145 137
f 141 138 148 156
f 91 94 96 95
f 92 91 95 98
f 99 100 102 101
f 94 99 101 96
f 100 103 105 102
f 107 92 98 108
f 103 110 111 105
f 113 114 116 115
f 110 113 115 111
f 114 117 119 116
f 121 107 108 124
f 117 125 126 119
f 125 127 129 126
f 131 121 124 132
f 133 131 132 136
f 139 140 142 141
f 143 133 136 144
f 140 143 144 142
f 127 146 147 129
f 149 150 152 151
f 146 149 151 147
f 153 154 156 155
f 150 153 155 152
f 154 139 141 156
`;

    // ==================== 1. SITE CONTENT ====================
    // The site's content lives in content/sections/*.json, one file per section of
    // the page (each is one tab in Pages CMS). Every file has "ar" and "en" texts,
    // plus that section's own data (projects, slides, links...). Pages CMS edits
    // those files on GitHub, and GitHub Pages republishes the site, so every
    // change reaches every visitor.
    const CONTENT_SECTIONS = ['menu', 'hero', 'showreel', 'portfolio-filters', 'portfolio', 'before-after', 'lab', 'skills', 'contact'];
    let siteContent = { projects: [], site: { available: true, contact: {}, beforeAfter: [], showreelUrl: '', stats: [] } };

    function safeJsonParse(raw, fallback) {
      if (!raw || typeof raw !== 'string') return fallback;
      try {
        const parsed = JSON.parse(raw);
        return parsed !== null && parsed !== undefined ? parsed : fallback;
      } catch (e) {
        return fallback;
      }
    }

    async function loadJson(path) {
      // no-cache: always check for a newer version so edits show up right away
      const response = await fetch(path, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`Could not load ${path}: ${response.status}`);
      return response.json();
    }

    async function loadSiteContent() {
      // Load every section; if one file is broken, the others still show.
      const results = await Promise.allSettled(
        CONTENT_SECTIONS.map((name) => loadJson(`content/sections/${name}.json`))
      );
      const sec = {};
      const failed = [];
      results.forEach((r, i) => {
        const name = CONTENT_SECTIONS[i];
        if (r.status === 'fulfilled' && r.value && typeof r.value === 'object') {
          sec[name] = r.value;
          ['ar', 'en'].forEach((lang) => Object.assign(i18nDict[lang], r.value[lang] || {}));
        } else {
          sec[name] = {};
          failed.push(name);
          console.error(`Content section "${name}" failed to load:`, r.reason);
        }
      });
      const list = (v) => (Array.isArray(v) ? v : []);
      siteContent = {
        // Each project gets an internal key from its place in the list (there is no ID field to fill in).
        projects: list(sec.portfolio.projects).map((p, i) => ({ ...p, key: `p${i}` })),
        filters: list(sec['portfolio-filters']).filter((f) => f && f.id),
        site: {
          available: sec.hero.available !== false,
          showreelUrl: sec.showreel.videoFile || sec.showreel.videoUrl || '', // an uploaded file wins over the link
          stats: list(sec.hero.stats),
          beforeAfter: list(sec['before-after'].slides),
          contact: sec.contact.links || {}
        }
      };
      if (failed.length) throw new Error(`Failed sections: ${failed.join(', ')}`);
    }

    // Image paths saved by the CMS start with "/". Make them relative so the site
    // also works when GitHub Pages serves it from a sub-folder (username.github.io/repo/).
    function assetUrl(path) {
      if (!path) return '';
      if (/^(https?:|data:|blob:)/i.test(path)) return path;
      return path.replace(/^\/+/, '');
    }

    // ==================== 2. CLEAN RED & SKY-BLUE STROKE SVG ICONS REGISTRY ====================
    const SVG_ICONS = {
      pause: `<svg class="w-3.5 h-3.5 icon-red" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
      play: `<svg class="w-3.5 h-3.5 icon-red" viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
      frameBoth: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="12" cy="12" r="4"/></svg>`,
      frameCube: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>`,
      frameRing: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>`,
      frameOff: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>`,
      gridPlaceholder: `<svg class="w-9 h-9 icon-red mb-2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>`,
      sparkPlaceholder: `<svg class="w-9 h-9 icon-red mb-2" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
    };

    // ==================== 3. TOAST NOTIFICATION HELPER ====================
    let toastTimer = null;
    function showToast(msg) {
      const box = document.getElementById('toastBox');
      const txt = document.getElementById('toastText');
      if (!box || !txt) return;
      txt.textContent = msg;
      box.classList.remove('opacity-0', 'translate-y-2');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        box.classList.add('opacity-0', 'translate-y-2');
      }, 3200);
    }

    // ==================== 4. LANGUAGE & UI LABELS ====================
    // Labels for the site's controls. The editable site texts (headings, bio,
    // filters...) are added from content/sections/*.json by loadSiteContent().
    let currentLang = 'ar';

    const i18nDict = {
      ar: {
        light3dBtn: 'إضاءة 3D',
        light3dPanelTitle: 'تحكم إضاءة 3D',
        presetBrand: 'هوية سماوي',
        presetStudio: 'استوديو ناصع',
        presetCrimson: 'أحمر درامي',
        presetContrast: 'تباين عالي',
        keyLightLbl: 'الإضاءة الرئيسية',
        ambLightLbl: 'الإضاءة المحيطة',
        lightAngleLbl: 'زاوية الضوء',
        rimColorLbl: 'لون الحواف (Rim):',
        frameBoth: 'مكعب + حلقة',
        frameCube: 'مكعب ستروك',
        frameRing: 'حلقات مدارية',
        frameOff: 'بدون إطار',
        spinToggleTitle: 'إيقاف / تشغيل الدوران',
        light3dTitle: 'تعديل إضاءة المجسم 3D',
        frameToggleTitle: 'تغيير الإطار المحيط بالمجسم',
        rimSky: 'سماوي',
        rimRed: 'أحمر',
        rimOffWhite: 'أوف وايت',
        dragHint: 'اسحب للتدوير 360° • عجلة الماوس للتكبير',
        bdDragHint: 'اسحب يميناً ويساراً للمقارنة',
        bdPrevTitle: 'السابق',
        bdNextTitle: 'التالي',
        viewOriginal: 'مشاهدة العمل الأصلي',
        viewFull: 'عرض كامل ←',
        rotate3d: 'حرّك 3D ←',
        noMedia: 'اضغط على "مشاهدة العمل الأصلي" بالأسفل لرؤية العمل كاملاً.',
        reelVolumeTitle: 'مستوى الصوت',
        reelProgressTitle: 'تقدّم المقطع',
        noProjects: 'لا توجد أعمال في هذا القسم بعد.',
        reelSoundOff: 'الصوت مغلق',
        reelSoundOn: 'الصوت يعمل',

        contentError: 'تعذر تحميل محتوى الموقع'
      },
      en: {
        light3dBtn: '3D Lighting',
        light3dPanelTitle: '3D Lighting Controls',
        presetBrand: 'Brand Sky',
        presetStudio: 'Bright Studio',
        presetCrimson: 'Dramatic Red',
        presetContrast: 'High Contrast',
        keyLightLbl: 'Key Light',
        ambLightLbl: 'Ambient Light',
        lightAngleLbl: 'Light Angle',
        rimColorLbl: 'Rim Color:',
        frameBoth: 'Cube + Ring',
        frameCube: 'Stroke Cube',
        frameRing: 'Orbit Rings',
        frameOff: 'No Frame',
        spinToggleTitle: 'Pause / play rotation',
        light3dTitle: 'Adjust the 3D lighting',
        frameToggleTitle: 'Change the frame around the model',
        rimSky: 'Sky blue',
        rimRed: 'Red',
        rimOffWhite: 'Off-white',
        dragHint: 'Drag to rotate 360° • Scroll to zoom',
        bdDragHint: 'Drag left and right to compare',
        bdPrevTitle: 'Previous',
        bdNextTitle: 'Next',
        viewOriginal: 'View Original Work',
        viewFull: 'View →',
        rotate3d: 'Rotate in 3D →',
        noMedia: 'Click "View Original Work" below to see the full project.',
        reelVolumeTitle: 'Volume',
        reelProgressTitle: 'Video progress',
        noProjects: 'No work in this category yet.',
        reelSoundOff: 'Sound off',
        reelSoundOn: 'Sound on',

        contentError: 'Could not load the site content'
      }
    };

    const t = (key) => (i18nDict[currentLang] && i18nDict[currentLang][key]) ?? (i18nDict.ar[key] ?? '');

    // ==================== 5. PORTFOLIO & BEFORE / AFTER STATE ====================
    let activeFilter = 'all';
    let activeBdIndex = 0;
    const sketchfabThumbs = {}; // projectId -> thumbnail URL, used when a project has no image

    // ==================== 7. REAL EZ OBJ PARSER, BRAND COLOR ACCURACY & HERO 3D LIGHTING ====================
    let heroScene, heroCamera, heroRenderer;
    let heroModelPivot, heroFrameGroup, outerWireCube, outerRingGroup;
    let heroAmbLight, heroKeyLight, heroRimLight, heroBackLight;
    let currentTargetObject = null;
    let currentWfMode = 'solid';
    let currentFrameMode = 0;
    let isAutoSpinning = true;
    let isDraggingHero = false;
    let prevPointer = { x: 0, y: 0 };
    let targetRot = { x: 0.14, y: 0.35 };
    let heroLightingState = {
      preset: 'brand',
      keyIntensity: 1.15,
      ambIntensity: 0.60,
      angleDeg: 45,
      rimHex: '#80CCFF'
    };

    /**
     * Converts an sRGB hex color to linear space so Three.js r128 with sRGBEncoding
     * renders exact Brand Identity colors (#C00000 true deep red, #80CCFF sky blue, #E3E2DE off-white)
     * without washing red out into pink!
     */
    function brandColor(hex) {
      return new THREE.Color(hex).convertSRGBToLinear();
    }

    function applyHeroLighting(state) {
      heroLightingState = { ...heroLightingState, ...state };
      if (heroKeyLight && heroAmbLight && heroRimLight) {
        const rad = (heroLightingState.angleDeg * Math.PI) / 180;
        heroKeyLight.position.set(Math.cos(rad) * 6.5, 5.2, Math.sin(rad) * 6.5);
        heroKeyLight.intensity = Number(heroLightingState.keyIntensity);
        heroAmbLight.intensity = Number(heroLightingState.ambIntensity);
        heroRimLight.color.copy(brandColor(heroLightingState.rimHex));
        heroRimLight.intensity = heroLightingState.preset === 'contrast' ? 2.6 : 1.75;
      }

      // Sync UI sliders & values
      const kEl = document.getElementById('rangeKeyLight');
      const aEl = document.getElementById('rangeAmbLight');
      const angEl = document.getElementById('rangeLightAngle');
      const rimEl = document.getElementById('pickerRimColor');
      if (kEl) kEl.value = heroLightingState.keyIntensity;
      if (aEl) aEl.value = heroLightingState.ambIntensity;
      if (angEl) angEl.value = heroLightingState.angleDeg;
      if (rimEl) rimEl.value = heroLightingState.rimHex;

      const vk = document.getElementById('valKeyLight');
      const va = document.getElementById('valAmbLight');
      const vang = document.getElementById('valLightAngle');
      if (vk) vk.textContent = Number(heroLightingState.keyIntensity).toFixed(2);
      if (va) va.textContent = Number(heroLightingState.ambIntensity).toFixed(2);
      if (vang) vang.textContent = `${heroLightingState.angleDeg}°`;

      document.querySelectorAll('.light-preset-btn').forEach((btn) => {
        const act = btn.dataset.lightPreset === heroLightingState.preset;
        btn.classList.toggle('bg-skybrand/20', act);
        btn.classList.toggle('border-skybrand', act);
        btn.classList.toggle('bg-white/5', !act);
        btn.classList.toggle('border-white/10', !act);
      });

      localStorage.setItem('etharHeroLighting', JSON.stringify(heroLightingState));
    }

    function applyLightPreset(name) {
      const presets = {
        brand: { preset: 'brand', keyIntensity: 1.15, ambIntensity: 0.60, angleDeg: 45, rimHex: '#80CCFF' },
        studio: { preset: 'studio', keyIntensity: 1.45, ambIntensity: 0.85, angleDeg: 65, rimHex: '#E3E2DE' },
        crimson: { preset: 'crimson', keyIntensity: 0.95, ambIntensity: 0.42, angleDeg: 135, rimHex: '#C00000' },
        contrast: { preset: 'contrast', keyIntensity: 2.05, ambIntensity: 0.28, angleDeg: 25, rimHex: '#80CCFF' }
      };
      if (presets[name]) applyHeroLighting(presets[name]);
    }

    function buildRealEZLogoFromOBJ(objText) {
      const vertices = [];
      const objects = { E: [], Z: [] };
      let currentObj = 'E';

      const lines = objText.split(/\r?\n/);
      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) continue;
        const parts = line.split(/\s+/);
        if (parts[0] === 'o') {
          currentObj = parts[1] || 'E';
          if (!objects[currentObj]) objects[currentObj] = [];
        } else if (parts[0] === 'v') {
          vertices.push(new THREE.Vector3(
            parseFloat(parts[1]),
            parseFloat(parts[2]),
            parseFloat(parts[3])
          ));
        } else if (parts[0] === 'f') {
          const faceIndices = parts.slice(1).map((tok) => parseInt(tok.split('/')[0], 10) - 1);
          if (faceIndices.length >= 3) {
            objects[currentObj].push(faceIndices);
          }
        }
      }

      const rootGroup = new THREE.Group();
      rootGroup.userData.isRealEZLogo = true;

      // Exact Brand Identity colors in true linear color space (NO pinkish tint on Z!)
      const materialsConfig = {
        E: {
          face: new THREE.MeshStandardMaterial({
            color: brandColor('#E3E2DE'),
            emissive: brandColor('#E3E2DE'),
            emissiveIntensity: 0.22,
            roughness: 0.45,
            metalness: 0.06,
            polygonOffset: true,
            polygonOffsetFactor: 1.5,
            polygonOffsetUnits: 1.5
          }),
          side: new THREE.MeshStandardMaterial({
            color: brandColor('#B5B4B0'),
            roughness: 0.58,
            metalness: 0.12,
            polygonOffset: true,
            polygonOffsetFactor: 1.5,
            polygonOffsetUnits: 1.5
          }),
          clay: new THREE.MeshStandardMaterial({
            color: brandColor('#222222'),
            roughness: 0.72,
            metalness: 0.14,
            polygonOffset: true,
            polygonOffsetFactor: 1.8,
            polygonOffsetUnits: 1.8
          })
        },
        Z: {
          face: new THREE.MeshStandardMaterial({
            color: brandColor('#C00000'),
            emissive: brandColor('#680000'),
            emissiveIntensity: 0.28,
            roughness: 0.38,
            metalness: 0.10,
            polygonOffset: true,
            polygonOffsetFactor: 1.5,
            polygonOffsetUnits: 1.5
          }),
          side: new THREE.MeshStandardMaterial({
            color: brandColor('#7A0000'),
            roughness: 0.52,
            metalness: 0.16,
            polygonOffset: true,
            polygonOffsetFactor: 1.5,
            polygonOffsetUnits: 1.5
          }),
          clay: new THREE.MeshStandardMaterial({
            color: brandColor('#8E0000'),
            roughness: 0.68,
            metalness: 0.14,
            polygonOffset: true,
            polygonOffsetFactor: 1.8,
            polygonOffsetUnits: 1.8
          })
        }
      };

      let totalQuads = 0;
      let totalTris = 0;

      ['E', 'Z'].forEach((objName) => {
        const faces = objects[objName] || [];
        const facePos = [];
        const faceNorm = [];
        const sidePos = [];
        const sideNorm = [];

        const quadEdgeSet = new Set();
        const quadLinePos = [];
        const triEdgeSet = new Set();
        const triLinePos = [];

        const addUniqueEdge = (set, arr, idxA, idxB) => {
          const lo = Math.min(idxA, idxB);
          const hi = Math.max(idxA, idxB);
          const key = `${lo}_${hi}`;
          if (set.has(key)) return;
          set.add(key);
          const va = vertices[idxA];
          const vb = vertices[idxB];
          arr.push(va.x, va.y, va.z, vb.x, vb.y, vb.z);
        };

        const pushTri = (posArr, normArr, a, b, c, normal) => {
          posArr.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
          normArr.push(normal.x, normal.y, normal.z, normal.x, normal.y, normal.z, normal.x, normal.y, normal.z);
        };

        for (const f of faces) {
          const v0 = vertices[f[0]];
          const v1 = vertices[f[1]];
          const v2 = vertices[f[2]];
          const e1 = new THREE.Vector3().subVectors(v1, v0);
          const e2 = new THREE.Vector3().subVectors(v2, v0);
          const normal = new THREE.Vector3().crossVectors(e1, e2).normalize();
          const isFrontOrBack = Math.abs(normal.z) > 0.5;
          const targetPos = isFrontOrBack ? facePos : sidePos;
          const targetNorm = isFrontOrBack ? faceNorm : sideNorm;

          if (f.length === 4) {
            totalQuads += 1;
            totalTris += 2;
            const v3 = vertices[f[3]];
            pushTri(targetPos, targetNorm, v0, v1, v2, normal);
            pushTri(targetPos, targetNorm, v0, v2, v3, normal);

            addUniqueEdge(quadEdgeSet, quadLinePos, f[0], f[1]);
            addUniqueEdge(quadEdgeSet, quadLinePos, f[1], f[2]);
            addUniqueEdge(quadEdgeSet, quadLinePos, f[2], f[3]);
            addUniqueEdge(quadEdgeSet, quadLinePos, f[3], f[0]);

            addUniqueEdge(triEdgeSet, triLinePos, f[0], f[1]);
            addUniqueEdge(triEdgeSet, triLinePos, f[1], f[2]);
            addUniqueEdge(triEdgeSet, triLinePos, f[2], f[3]);
            addUniqueEdge(triEdgeSet, triLinePos, f[3], f[0]);
            addUniqueEdge(triEdgeSet, triLinePos, f[0], f[2]);
          } else {
            totalTris += 1;
            pushTri(targetPos, targetNorm, v0, v1, v2, normal);
            addUniqueEdge(quadEdgeSet, quadLinePos, f[0], f[1]);
            addUniqueEdge(quadEdgeSet, quadLinePos, f[1], f[2]);
            addUniqueEdge(quadEdgeSet, quadLinePos, f[2], f[0]);
            addUniqueEdge(triEdgeSet, triLinePos, f[0], f[1]);
            addUniqueEdge(triEdgeSet, triLinePos, f[1], f[2]);
            addUniqueEdge(triEdgeSet, triLinePos, f[2], f[0]);
          }
        }

        const letterGroup = new THREE.Group();
        letterGroup.name = objName;
        const cfg = materialsConfig[objName];

        if (facePos.length > 0) {
          const geoF = new THREE.BufferGeometry();
          geoF.setAttribute('position', new THREE.Float32BufferAttribute(facePos, 3));
          geoF.setAttribute('normal', new THREE.Float32BufferAttribute(faceNorm, 3));
          const meshF = new THREE.Mesh(geoF, cfg.face);
          meshF.userData.origMaterial = cfg.face;
          meshF.userData.clayMaterial = cfg.clay;
          meshF.userData.letterKey = objName;
          letterGroup.add(meshF);
        }

        if (sidePos.length > 0) {
          const geoS = new THREE.BufferGeometry();
          geoS.setAttribute('position', new THREE.Float32BufferAttribute(sidePos, 3));
          geoS.setAttribute('normal', new THREE.Float32BufferAttribute(sideNorm, 3));
          const meshS = new THREE.Mesh(geoS, cfg.side);
          meshS.userData.origMaterial = cfg.side;
          meshS.userData.clayMaterial = cfg.clay;
          meshS.userData.letterKey = objName;
          letterGroup.add(meshS);
        }

        // Exact Real Quad Topology in Brand Sky Blue (#80CCFF)
        const quadGeo = new THREE.BufferGeometry();
        quadGeo.setAttribute('position', new THREE.Float32BufferAttribute(quadLinePos, 3));
        const quadLines = new THREE.LineSegments(
          quadGeo,
          new THREE.LineBasicMaterial({ color: brandColor('#80CCFF'), transparent: true, opacity: 0.96 })
        );
        quadLines.visible = false;
        quadLines.userData.isCustomQuadTopo = true;
        letterGroup.add(quadLines);

        // Exact Real Tris Wireframe in Brand Sky Blue / Red Accent
        const triGeo = new THREE.BufferGeometry();
        triGeo.setAttribute('position', new THREE.Float32BufferAttribute(triLinePos, 3));
        const triLines = new THREE.LineSegments(
          triGeo,
          new THREE.LineBasicMaterial({ color: brandColor('#80CCFF'), transparent: true, opacity: 0.92 })
        );
        triLines.visible = false;
        triLines.userData.isCustomTriTopo = true;
        letterGroup.add(triLines);

        rootGroup.add(letterGroup);
      });

      rootGroup.userData.exactQuadCount = totalQuads;
      rootGroup.userData.exactTriCount = totalTris;
      return rootGroup;
    }

    function computeGeometryStats(rootObj) {
      const el = document.getElementById('heroPolyStats');
      if (!el) return;
      el.textContent = `QUADS: ${rootObj.userData.exactQuadCount} • TRIS: ${rootObj.userData.exactTriCount}`;
    }

    function applyWireframeMode(mode) {
      currentWfMode = mode;
      document.querySelectorAll('.wf-mode-btn').forEach((b) => {
        const active = b.dataset.wfMode === mode;
        b.classList.toggle('bg-crimson', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('text-zinc-300', !active);
      });

      if (!currentTargetObject) return;

      // The EZ logo carries its own quad and triangle line overlays (brand sky blue #80CCFF)
      const darkTriClayE = new THREE.MeshStandardMaterial({
        color: brandColor('#222222'),
        roughness: 0.82,
        metalness: 0.14,
        polygonOffset: true,
        polygonOffsetFactor: 1.8,
        polygonOffsetUnits: 1.8
      });
      const darkTriClayZ = new THREE.MeshStandardMaterial({
        color: brandColor('#5E0000'),
        roughness: 0.82,
        metalness: 0.14,
        polygonOffset: true,
        polygonOffsetFactor: 1.8,
        polygonOffsetUnits: 1.8
      });

      currentTargetObject.traverse((child) => {
        if (child.userData.isCustomQuadTopo) {
          child.visible = (mode === 'quads' || mode === 'hybrid');
          child.material.color.copy(brandColor('#80CCFF'));
          child.material.opacity = mode === 'hybrid' ? 0.65 : 0.98;
        } else if (child.userData.isCustomTriTopo) {
          child.visible = (mode === 'tris');
          child.material.color.copy(brandColor('#80CCFF'));
        } else if (child.isMesh) {
          if (mode === 'solid' || mode === 'hybrid') {
            child.material = child.userData.origMaterial;
          } else if (mode === 'quads') {
            child.material = child.userData.clayMaterial || child.userData.origMaterial;
          } else if (mode === 'tris') {
            child.material = child.userData.letterKey === 'Z' ? darkTriClayZ : darkTriClayE;
          }
        }
      });
    }

    function setHeroModelObject(newObj) {
      if (!heroModelPivot) return;
      while (heroModelPivot.children.length > 0) {
        heroModelPivot.remove(heroModelPivot.children[0]);
      }

      // Normalize scale to sit cleanly inside the 2.85 stroke cube & orbital rings
      const box = new THREE.Box3().setFromObject(newObj);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const targetSize = 1.92;
      const scale = targetSize / maxDim;

      newObj.scale.multiplyScalar(scale);
      newObj.position.sub(center.multiplyScalar(scale));

      heroModelPivot.add(newObj);
      currentTargetObject = newObj;
      computeGeometryStats(newObj);
      applyWireframeMode(currentWfMode);
    }

    function updateFrameVisibility() {
      const btn = document.getElementById('heroFrameToggle');
      if (!outerWireCube || !outerRingGroup || !btn) return;
      const t = i18nDict[currentLang] || i18nDict.ar;
      const configs = [
        { icon: SVG_ICONS.frameBoth, label: t.frameBoth },
        { icon: SVG_ICONS.frameCube, label: t.frameCube },
        { icon: SVG_ICONS.frameRing, label: t.frameRing },
        { icon: SVG_ICONS.frameOff, label: t.frameOff }
      ];
      outerWireCube.visible = (currentFrameMode === 0 || currentFrameMode === 1);
      outerRingGroup.visible = (currentFrameMode === 0 || currentFrameMode === 2);
      btn.innerHTML = `${configs[currentFrameMode].icon}<span>${configs[currentFrameMode].label}</span>`;
    }

    function initHero3D() {
      const container = document.getElementById('heroCanvasContainer');
      if (!container || typeof THREE === 'undefined') return;

      heroScene = new THREE.Scene();
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;

      heroCamera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
      // Closest camera distance at which the whole scene (outer cube corners and
      // rings, radius about 2.75 around the centre) still fits inside the canvas.
      // Zooming in stops there, so nothing is ever cut off at the edges.
      const SCENE_RADIUS = 2.75;
      const minHeroDistance = () => {
        const halfV = THREE.MathUtils.degToRad(heroCamera.fov / 2);
        const halfH = Math.atan(Math.tan(halfV) * heroCamera.aspect);
        return SCENE_RADIUS / Math.sin(Math.min(halfV, halfH));
      };
      const MAX_HERO_DISTANCE = 13;
      const clampHeroZoom = () => {
        heroCamera.position.z = Math.max(minHeroDistance(), Math.min(MAX_HERO_DISTANCE, heroCamera.position.z));
      };
      heroCamera.position.set(0, 0, minHeroDistance() * 1.08);

      heroRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      heroRenderer.setSize(w, h);
      heroRenderer.outputEncoding = THREE.sRGBEncoding;
      container.innerHTML = '';
      container.appendChild(heroRenderer.domElement);

      // Studio Lighting tuned for Exact Brand Red (#C00000) & Sky Blue (#80CCFF)
      heroAmbLight = new THREE.AmbientLight(0xffffff, heroLightingState.ambIntensity);
      heroScene.add(heroAmbLight);

      heroKeyLight = new THREE.DirectionalLight(0xffffff, heroLightingState.keyIntensity);
      heroKeyLight.position.set(4.5, 5.2, 4.5);
      heroScene.add(heroKeyLight);

      heroRimLight = new THREE.PointLight(brandColor('#80CCFF'), 1.75, 18);
      heroRimLight.position.set(-4.2, -1.8, 3.8);
      heroScene.add(heroRimLight);

      heroBackLight = new THREE.DirectionalLight(brandColor('#E3E2DE'), 0.55);
      heroBackLight.position.set(-3, 2, -6);
      heroScene.add(heroBackLight);

      // Pivot for the EZ logo
      heroModelPivot = new THREE.Group();
      heroScene.add(heroModelPivot);

      // Outer Frame Group: Sky-Blue (#80CCFF) Wireframe Stroke Cube + Orbital Rings
      heroFrameGroup = new THREE.Group();
      heroScene.add(heroFrameGroup);

      // 1) Outer Wireframe Stroke Cube in Brand Sky Blue (#80CCFF)
      outerWireCube = new THREE.Group();
      const cubeEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.85, 2.85, 2.85));
      const cubeStroke = new THREE.LineSegments(
        cubeEdges,
        new THREE.LineBasicMaterial({ color: brandColor('#80CCFF'), transparent: true, opacity: 0.62 })
      );
      outerWireCube.add(cubeStroke);

      const outerHaloEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.08, 3.08, 3.08));
      const outerHalo = new THREE.LineSegments(
        outerHaloEdges,
        new THREE.LineBasicMaterial({ color: brandColor('#E3E2DE'), transparent: true, opacity: 0.16 })
      );
      outerWireCube.add(outerHalo);

      const cornerGeo = new THREE.SphereGeometry(0.044, 10, 10);
      const cornerMat = new THREE.MeshBasicMaterial({ color: brandColor('#80CCFF') });
      [-1.425, 1.425].forEach(cx => [-1.425, 1.425].forEach(cy => [-1.425, 1.425].forEach(cz => {
        const dot = new THREE.Mesh(cornerGeo, cornerMat);
        dot.position.set(cx, cy, cz);
        outerWireCube.add(dot);
      })));
      heroFrameGroup.add(outerWireCube);

      // 2) Outer Orbital Rings in Brand Sky Blue (#80CCFF) & Soft Brand Paper (#E3E2DE)
      outerRingGroup = new THREE.Group();
      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(2.18, 0.015, 16, 96),
        new THREE.MeshBasicMaterial({ color: brandColor('#80CCFF'), transparent: true, opacity: 0.85 })
      );
      ring1.rotation.x = Math.PI / 2.6;
      outerRingGroup.add(ring1);

      const ring2 = new THREE.Mesh(
        new THREE.TorusGeometry(2.42, 0.008, 12, 96),
        new THREE.MeshBasicMaterial({ color: brandColor('#E3E2DE'), transparent: true, opacity: 0.28 })
      );
      ring2.rotation.x = -Math.PI / 3.1;
      ring2.rotation.y = Math.PI / 5;
      outerRingGroup.add(ring2);
      heroFrameGroup.add(outerRingGroup);

      // Load Real EZ 3D Logo from Exact OBJ Topology & Apply Saved Lighting
      setHeroModelObject(buildRealEZLogoFromOBJ(EZ_LOGO_OBJ_DATA));
      updateFrameVisibility();
      applyHeroLighting(heroLightingState);

      // Mouse & Touch Orbit Controls
      const dom = heroRenderer.domElement;
      const startDrag = (x, y) => { isDraggingHero = true; prevPointer = { x, y }; };
      const moveDrag = (x, y) => {
        if (!isDraggingHero) return;
        targetRot.y += (x - prevPointer.x) * 0.0085;
        targetRot.x = Math.max(-1.3, Math.min(1.3, targetRot.x + (y - prevPointer.y) * 0.0085));
        prevPointer = { x, y };
      };
      const endDrag = () => { isDraggingHero = false; };

      dom.addEventListener('mousedown', (e) => startDrag(e.clientX, e.clientY));
      window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY), { passive: true });
      window.addEventListener('mouseup', endDrag);

      dom.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) startDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      dom.addEventListener('touchmove', (e) => {
        if (e.touches.length === 1) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      dom.addEventListener('touchend', endDrag);

      // Wheel Zoom
      dom.addEventListener('wheel', (e) => {
        e.preventDefault();
        heroCamera.position.z += e.deltaY * 0.004;
        clampHeroZoom();
      }, { passive: false });

      // Responsive Resize: follow the container's real size (it can change after the styles load)
      const resizeHero = () => {
        if (!container || !heroRenderer || !heroCamera) return;
        const nw = container.clientWidth || 400;
        const nh = container.clientHeight || 400;
        heroCamera.aspect = nw / nh;
        heroCamera.updateProjectionMatrix();
        clampHeroZoom();
        heroRenderer.setSize(nw, nh);
      };
      window.addEventListener('resize', resizeHero);
      if ('ResizeObserver' in window) new ResizeObserver(resizeHero).observe(container);

      // Pause 3D rendering when Hero is scrolled out of view for smooth fast page scrolling
      let heroVisible = true;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
          heroVisible = entries[0]?.isIntersecting ?? true;
        }, { threshold: 0.01 }).observe(container);
      }

      // Animation Loop
      let clock = 0;
      function animateHero() {
        requestAnimationFrame(animateHero);
        if (document.hidden || !heroVisible) return;
        clock += 0.01;
        if (isAutoSpinning && !isDraggingHero) {
          targetRot.y += 0.007;
        }
        heroModelPivot.rotation.y += (targetRot.y - heroModelPivot.rotation.y) * 0.09;
        heroModelPivot.rotation.x += (targetRot.x - heroModelPivot.rotation.x) * 0.09;
        heroModelPivot.position.y = Math.sin(clock * 1.4) * 0.05;

        if (outerWireCube) {
          outerWireCube.rotation.y = -clock * 0.28 + targetRot.y * 0.22;
          outerWireCube.rotation.x = Math.sin(clock * 0.4) * 0.16 + targetRot.x * 0.18;
        }
        if (outerRingGroup) {
          outerRingGroup.rotation.z = clock * 0.35;
          outerRingGroup.rotation.y = clock * 0.22;
        }
        heroRenderer.render(heroScene, heroCamera);
      }
      animateHero();
    }

    // ==================== 8. SUBTLE SKY-BLUE (#80CCFF) CURSOR SPARKS ENGINE (IDLE-SAFE) ====================
    function initBlueCursorSparks() {
      const canvas = document.getElementById('cursorSparksCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let w = (canvas.width = window.innerWidth);
      let h = (canvas.height = window.innerHeight);
      const sparks = [];
      let lastX = -999, lastY = -999;
      let rafRunning = false;

      window.addEventListener('resize', () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      });

      function animateSparks() {
        ctx.clearRect(0, 0, w, h);
        if (sparks.length === 0) {
          rafRunning = false;
          return;
        }
        ctx.fillStyle = 'rgba(128, 204, 255, 1)';
        ctx.shadowColor = '#80CCFF';
        ctx.shadowBlur = 6;

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.alpha -= s.decay;
          if (s.alpha <= 0.02) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = s.alpha * 0.78;
          if (s.star) {
            ctx.beginPath();
            ctx.moveTo(s.x, s.y - s.size * 1.45);
            ctx.lineTo(s.x + s.size * 0.45, s.y - s.size * 0.45);
            ctx.lineTo(s.x + s.size * 1.45, s.y);
            ctx.lineTo(s.x + s.size * 0.45, s.y + s.size * 0.45);
            ctx.lineTo(s.x, s.y + s.size * 1.45);
            ctx.lineTo(s.x - s.size * 0.45, s.y + s.size * 0.45);
            ctx.lineTo(s.x - s.size * 1.45, s.y);
            ctx.lineTo(s.x - s.size * 0.45, s.y - s.size * 0.45);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * 0.65, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(animateSparks);
      }

      window.addEventListener('mousemove', (e) => {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        const dist = Math.hypot(dx, dy);
        if (dist < 6) return;
        lastX = e.clientX;
        lastY = e.clientY;

        // Small sparks that trail right at the cursor
        const count = dist > 30 ? 3 : 2;
        for (let i = 0; i < count; i++) {
          if (sparks.length > 48) sparks.shift();
          const angle = Math.random() * Math.PI * 2;
          const speed = 0.2 + Math.random() * 0.6;
          sparks.push({
            x: e.clientX + (Math.random() - 0.5) * 8,
            y: e.clientY + (Math.random() - 0.5) * 8,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.15,
            size: 0.6 + Math.random() * 1.1,
            alpha: 0.75 + Math.random() * 0.2,
            decay: 0.03 + Math.random() * 0.02,
            star: Math.random() > 0.6
          });
        }
        if (!rafRunning) {
          rafRunning = true;
          requestAnimationFrame(animateSparks);
        }
      }, { passive: true });
    }

    // ==================== ANIMATED BACKGROUND GRID ====================
    // Draws the blueprint grid on a canvas: the lines sway gently like wind,
    // and the lines near the mouse glow and pulse only while the mouse moves.
    function initWindGrid() {
      const canvas = document.getElementById('bgGridCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const CELL = 48;      // grid spacing, matches the old CSS grid
      const STEP = 16;      // segment length used to bend the lines
      const GLOW_R = 170;   // glow radius around the mouse
      let w = 0, h = 0;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener('resize', resize);

      const mouse = { x: -9999, y: -9999 };
      let energy = 0; // 0..1, rises while the mouse moves and fades when it stops
      window.addEventListener('mousemove', (e) => {
        const moved = Math.hypot(e.clientX - mouse.x, e.clientY - mouse.y);
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        energy = Math.min(1, energy + Math.min(moved, 60) / 120);
      }, { passive: true });
      document.addEventListener('mouseleave', () => { energy = 0; });

      // Wind: layered slow sine waves with a gust that rises and falls
      const wind = (x, y, t) => {
        if (reduceMotion) return [0, 0];
        const gust = 0.6 + 0.4 * Math.sin(t * 0.00023);
        const dx = (Math.sin(y * 0.012 + t * 0.0011) * 3.2 + Math.sin((x + y) * 0.006 + t * 0.0007) * 2) * gust;
        const dy = (Math.sin(x * 0.010 + t * 0.0009) * 2.6 + Math.cos((x - y) * 0.005 + t * 0.0006) * 1.6) * gust;
        return [dx, dy];
      };

      // Adds the grid lines inside a box to the current path (screen coordinates)
      const traceLines = (t, x0, y0, x1, y1, vertical) => {
        const sy = window.scrollY;
        if (vertical) {
          for (let gx = Math.floor(x0 / CELL) * CELL; gx <= x1; gx += CELL) {
            for (let y = Math.floor(y0 / STEP) * STEP, first = true; y <= y1 + STEP; y += STEP, first = false) {
              const [dx, dy] = wind(gx, y + sy, t);
              if (first) ctx.moveTo(gx + dx, y + dy); else ctx.lineTo(gx + dx, y + dy);
            }
          }
        } else {
          for (let gy = Math.floor((y0 + sy) / CELL) * CELL - sy; gy <= y1; gy += CELL) {
            for (let x = Math.floor(x0 / STEP) * STEP, first = true; x <= x1 + STEP; x += STEP, first = false) {
              const [dx, dy] = wind(x, gy + sy, t);
              if (first) ctx.moveTo(x + dx, gy + dy); else ctx.lineTo(x + dx, gy + dy);
            }
          }
        }
      };

      let lastT = 0;
      function frame(t) {
        const dt = lastT ? Math.min(t - lastT, 100) : 16;
        lastT = t;
        ctx.clearRect(0, 0, w, h);
        ctx.lineWidth = 1;

        ctx.beginPath();
        traceLines(t, -CELL, -CELL, w + CELL, h + CELL, true);
        ctx.strokeStyle = 'rgba(128, 204, 255, 0.05)';
        ctx.stroke();

        ctx.beginPath();
        traceLines(t, -CELL, -CELL, w + CELL, h + CELL, false);
        ctx.strokeStyle = 'rgba(227, 226, 222, 0.045)';
        ctx.stroke();

        if (energy > 0.02) {
          const a = energy * (0.7 + 0.3 * Math.sin(t * 0.008)); // pulse
          const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, GLOW_R);
          g.addColorStop(0, `rgba(160, 218, 255, ${a})`);
          g.addColorStop(0.5, `rgba(128, 204, 255, ${0.5 * a})`);
          g.addColorStop(1, 'rgba(128, 204, 255, 0)');
          const bx0 = mouse.x - GLOW_R, by0 = mouse.y - GLOW_R;
          const bx1 = mouse.x + GLOW_R, by1 = mouse.y + GLOW_R;
          ctx.beginPath();
          traceLines(t, bx0, by0, bx1, by1, true);
          traceLines(t, bx0, by0, bx1, by1, false);
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.5;
          ctx.shadowColor = 'rgba(128, 204, 255, 1)';
          ctx.shadowBlur = 10;
          ctx.stroke();
          ctx.shadowBlur = 0;
          energy *= Math.exp(-dt / 450); // fade out over about half a second, same speed on any screen
        }

        requestAnimationFrame(frame);
      }

      document.body.classList.add('grid-canvas-ready');
      requestAnimationFrame(frame);
    }

    // ==================== HERO 3D CONTROLS ALIGNMENT ====================
    // On wide screens the two hero columns sit side by side; line the 3D controls
    // up with the first line of the hero text (same vertical centre). On narrow
    // screens the stage is below the text, so the controls keep their CSS position.
    function initHeroHudAlignment() {
      const hud = document.getElementById('hero3dHud');
      const stage = document.getElementById('hero3dStageCard');
      const badge = document.querySelector('#home [data-i18n="heroSubtitle"]');
      if (!hud || !stage || !badge) return;
      const wide = window.matchMedia('(min-width: 1024px)');

      const panel = document.getElementById('heroLightPanel');
      const align = () => {
        if (!wide.matches) {
          hud.style.top = '';
          if (panel) panel.style.top = '';
          return;
        }
        const stageTop = stage.getBoundingClientRect().top;
        const b = badge.getBoundingClientRect();
        const top = Math.max(0, b.top + b.height / 2 - hud.offsetHeight / 2 - stageTop);
        hud.style.top = top + 'px';
        // Keep the lighting panel just below the controls.
        if (panel) panel.style.top = (top + hud.offsetHeight + 8) + 'px';
      };

      align();
      window.addEventListener('resize', align);
      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(align);
        // The text moves whenever either hero column changes height (the columns
        // are centred against each other), so watch the columns as well.
        [stage, badge, hud, badge.parentElement, stage.parentElement, stage.closest('.grid')]
          .filter(Boolean)
          .forEach((el) => ro.observe(el));
      }
      document.fonts?.ready.then(align);
    }

    // ==================== SOFTWARE RIBBON (AUTO-SCROLL + WHEEL + DRAG) ====================
    // The track holds two identical sets of tools, so wrapping the offset at half
    // its width gives an endless loop in both directions.
    function initToolsRibbon() {
      const track = document.getElementById('softwareLogosMarqueeTrack');
      const wrap = track?.closest('.tools-marquee-wrap');
      if (!track || !wrap) return;
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const LOOP_SECONDS = 26; // time for one full loop when scrolling on its own

      let offset = 0;
      let hovering = false;
      let dragging = false;
      let resumeAt = 0; // after a touch drag, wait a moment before auto-scrolling again
      let dragStartX = 0, dragStartOffset = 0, dragPointerType = 'mouse';

      const loopWidth = () => track.scrollWidth / 2;
      const render = () => {
        const loop = loopWidth();
        if (loop > 0) offset = ((offset % loop) + loop) % loop;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      };

      wrap.addEventListener('mouseenter', () => { hovering = true; });
      wrap.addEventListener('mouseleave', () => { hovering = false; });

      // Mouse wheel / trackpad: move the ribbon instead of the page while hovering it
      wrap.addEventListener('wheel', (e) => {
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? wrap.clientWidth : 1;
        const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * unit;
        if (!delta) return;
        e.preventDefault();
        offset += delta;
        render();
      }, { passive: false });

      // Drag with the mouse, or swipe on touch screens
      wrap.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        dragging = true;
        dragStartX = e.clientX;
        dragStartOffset = offset;
        dragPointerType = e.pointerType;
        wrap.classList.add('is-dragging');
        wrap.setPointerCapture(e.pointerId);
      });
      wrap.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        offset = dragStartOffset - (e.clientX - dragStartX);
        render();
      });
      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        wrap.classList.remove('is-dragging');
        if (dragPointerType !== 'mouse') resumeAt = performance.now() + 1500;
      };
      wrap.addEventListener('pointerup', endDrag);
      wrap.addEventListener('pointercancel', endDrag);

      let lastT = 0;
      function frame(t) {
        const dt = lastT ? Math.min(t - lastT, 100) : 0;
        lastT = t;
        if (!reduceMotion && !hovering && !dragging && t >= resumeAt) {
          offset += (loopWidth() / (LOOP_SECONDS * 1000)) * dt;
          render();
        }
        requestAnimationFrame(frame);
      }
      render();
      requestAnimationFrame(frame);
    }

    // ==================== 9. GALLERY RENDERING & FULL-SCREEN PROJECT MODAL ====================
    function escapeHtml(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    const projectTitle = (p) => (currentLang === 'ar' ? p.titleAr : p.titleEn) || p.titleAr || p.titleEn || '';
    const projectDesc = (p) => (currentLang === 'ar' ? p.descriptionAr : p.descriptionEn) || p.descriptionAr || p.descriptionEn || '';
    const projectImage = (p) => assetUrl(p.image) || sketchfabThumbs[p.key] || '';
    // A category's button text in the current language (falls back to its ID).
    const categoryLabel = (id) => {
      const f = (siteContent.filters || []).find((x) => x.id === id);
      return f ? (currentLang === 'ar' ? f.labelAr || f.labelEn : f.labelEn || f.labelAr) || id : String(id || '');
    };
    const projectBadge = (p) => (p.sketchfabId ? '3D 360°' : (p.videoUrl ? 'VIDEO' : categoryLabel(p.category).toUpperCase()));

    // Filter buttons: "All" plus one per item in 4. Portfolio filters.
    function renderFilters() {
      const bar = document.getElementById('filterBar');
      if (!bar) return;
      const ids = (siteContent.filters || []).map((f) => f.id);
      if (activeFilter !== 'all' && !ids.includes(activeFilter)) activeFilter = 'all';
      const btn = (id, label) => {
        const act = id === activeFilter;
        return `<button type="button" data-filter="${escapeHtml(id)}" class="filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm cursor-pointer transition-all ${act ? 'active bg-crimson text-white font-bold' : 'bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 font-semibold'}">${escapeHtml(label)}</button>`;
      };
      bar.innerHTML = btn('all', t('fAll')) + ids.map((id) => btn(id, categoryLabel(id))).join('');
    }
    // Only allow plain hex colors from the CMS into the card's inline style
    const safeAccent = (c) => (/^#[0-9a-f]{3,8}$/i.test(c || '') ? c : '#80CCFF');

    function renderProjects() {
      const grid = document.getElementById('projectsGrid');
      if (!grid) return;

      const visible = siteContent.projects.filter((p) => activeFilter === 'all' || p.category === activeFilter);
      if (!visible.length) {
        grid.innerHTML = `<p class="col-span-full py-16 text-center text-sm text-zinc-400">${escapeHtml(t('noProjects'))}</p>`;
        return;
      }
      grid.innerHTML = visible.map((p) => {
        const imgSrc = projectImage(p);
        const title = projectTitle(p);
        const badge = projectBadge(p);
        const tools = Array.isArray(p.tools) ? p.tools : [];

        return `
          <article data-project-id="${escapeHtml(p.key)}" class="project-card group relative glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-skybrand/60 transition-all duration-300 flex flex-col">
            <div class="relative aspect-[16/11] bg-[#141418] overflow-hidden cursor-pointer" data-open-project="${escapeHtml(p.key)}">
              ${imgSrc
                ? `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(title)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />`
                : `<div class="w-full h-full flex flex-col items-center justify-center p-6 text-center relative" style="background: radial-gradient(circle at 80% 20%, ${safeAccent()}28, #141418 70%);">
                    <div class="text-white font-black text-lg leading-snug">${escapeHtml(title)}</div>
                   </div>`
              }
              <span class="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/75 border border-white/15 text-[10px] font-display font-bold text-white">${escapeHtml(badge)}</span>
            </div>

            <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <h3 class="text-lg font-bold text-white group-hover:text-skybrand transition-colors cursor-pointer" data-open-project="${escapeHtml(p.key)}">${escapeHtml(title)}</h3>
                <p class="text-xs text-zinc-400 leading-relaxed line-clamp-2">${escapeHtml(projectDesc(p))}</p>
              </div>
              <div class="flex items-center justify-between pt-3 border-t border-white/10">
                <div class="flex flex-wrap gap-1.5">
                  ${tools.slice(0, 3).map((tool) => `<span class="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-zinc-300">${escapeHtml(tool)}</span>`).join('')}
                </div>
                <button data-open-project="${escapeHtml(p.key)}" class="text-xs font-bold text-crimson hover:text-skybrand transition-colors cursor-pointer shrink-0">
                  ${escapeHtml(p.sketchfabId ? t('rotate3d') : t('viewFull'))}
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    function buildVideoEmbedHtml(url) {
      if (!url) return '';
      if (url.includes('youtube.com/watch') || url.includes('youtu.be/')) {
        const m = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
        if (m) return `<iframe class="w-full aspect-video" src="https://www.youtube.com/embed/${m[1]}" allowfullscreen></iframe>`;
      }
      if (url.includes('vimeo.com/')) {
        const m = url.match(/vimeo\.com\/(\d+)/);
        if (m) return `<iframe class="w-full aspect-video" src="https://player.vimeo.com/video/${m[1]}" allowfullscreen></iframe>`;
      }
      if (/\.(mp4|webm)(\?|$)/i.test(url)) {
        return `<video class="w-full aspect-video bg-black" controls src="${escapeHtml(assetUrl(url))}"></video>`;
      }
      return '';
    }

    function openProjectModal(key) {
      const p = siteContent.projects.find((x) => x.key === key);
      if (!p) return;
      const imgSrc = projectImage(p);
      const tools = Array.isArray(p.tools) ? p.tools : [];

      document.getElementById('pmCategory').textContent = categoryLabel(p.category).toUpperCase();
      document.getElementById('pmTitle').textContent = projectTitle(p);
      document.getElementById('pmDesc').textContent = projectDesc(p);
      const link = document.getElementById('pmExternalLink');
      link.href = p.link || '#';
      link.classList.toggle('hidden', !p.link);
      document.getElementById('pmTools').innerHTML = tools.map((tool) => `<span class="px-3 py-1 rounded-xl bg-white/10 text-xs font-semibold text-zinc-200">${escapeHtml(tool)}</span>`).join('');

      const mediaBox = document.getElementById('pmMedia');
      const sketchfabId = String(p.sketchfabId || '').replace(/[^a-zA-Z0-9]/g, '');
      if (sketchfabId) {
        mediaBox.innerHTML = `<iframe class="w-full h-[60vh] sm:h-[68vh] border-0" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen src="https://sketchfab.com/models/${sketchfabId}/embed?autospin=0.25&ui_theme=dark&dnt=1"></iframe>`;
      } else if (buildVideoEmbedHtml(p.videoUrl)) {
        mediaBox.innerHTML = buildVideoEmbedHtml(p.videoUrl);
      } else if (imgSrc) {
        mediaBox.innerHTML = `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(projectTitle(p))}" class="w-full max-h-[72vh] object-contain mx-auto" />`;
      } else {
        mediaBox.innerHTML = `<div class="p-14 text-center text-sm text-zinc-400">${escapeHtml(t('noMedia'))}</div>`;
      }

      document.getElementById('projectModal').classList.remove('hidden');
    }

    function closeProjectModal() {
      document.getElementById('projectModal')?.classList.add('hidden');
      const mediaBox = document.getElementById('pmMedia');
      if (mediaBox) mediaBox.innerHTML = ''; // stop any playing video or 3D embed
    }

    // ==================== 10. BEFORE / AFTER SLIDER ====================
    // ==================== BEFORE / AFTER TABS WHEEL ====================
    // The tab names sit in one row that slides under a fixed red box in the
    // middle; the name that stops in the box is the selected slide. The wheel
    // is up to 5 names wide (3 on phones); when some names are out of view,
    // arrows show that there are more.
    // Move it by dragging, the mouse wheel, a swipe, the arrows, or by clicking
    // a name.
    const bdWheel = { slot: 150, visible: 5, settleTimer: 0, dragging: false, dragged: false };

    function bdTabsRow() { return document.getElementById('bdTabs'); }
    function bdTabButtons() { return [...(bdTabsRow()?.querySelectorAll('[data-bd-index]') || [])]; }

    // Index of the name closest to the red box.
    function bdNearestIndex() {
      const row = bdTabsRow();
      if (!row) return 0;
      const box = row.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      let best = 0, bestDist = Infinity;
      bdTabButtons().forEach((b) => {
        const r = b.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - mid);
        if (d < bestDist) { bestDist = d; best = Number(b.dataset.bdIndex); }
      });
      return best;
    }

    // Slide the row so name `idx` sits in the red box.
    function bdCenterOn(idx, smooth) {
      const row = bdTabsRow();
      const btn = row?.querySelector(`[data-bd-index="${idx}"]`);
      if (!btn) return;
      const box = row.getBoundingClientRect(), r = btn.getBoundingClientRect();
      const delta = (r.left + r.width / 2) - (box.left + box.width / 2);
      row.scrollBy({ left: delta, behavior: smooth ? 'smooth' : 'auto' });
    }

    // Names fade the further they are from the red box.
    function bdUpdateFades() {
      const row = bdTabsRow();
      if (!row) return;
      const box = row.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      bdTabButtons().forEach((b) => {
        const r = b.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - mid) / bdWheel.slot;
        b.style.opacity = String(Math.max(0.35, 1 - dist * 0.3));
      });
    }

    function bdUpdateArrows() {
      const n = (siteContent.site.beforeAfter || []).length;
      const prev = document.getElementById('bdPrev');
      const next = document.getElementById('bdNext');
      if (prev) { prev.disabled = activeBdIndex <= 0; prev.setAttribute('aria-label', t('bdPrevTitle')); }
      if (next) { next.disabled = activeBdIndex >= n - 1; next.setAttribute('aria-label', t('bdNextTitle')); }
    }

    function bdMarkActive() {
      bdTabButtons().forEach((b) => {
        const on = Number(b.dataset.bdIndex) === activeBdIndex;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      bdUpdateArrows();
    }

    // Size the wheel. The selected name sits in the middle, so the wheel needs
    // room for the other names on both sides: 2 names → 3 slots, 3 or more → 5
    // (phones: 3). When some names can be out of view, arrows show.
    function bdLayout() {
      const strip = document.getElementById('bdStrip');
      if (!strip) return;
      const n = (siteContent.site.beforeAfter || []).length;
      const phone = window.matchMedia('(max-width: 639px)').matches;
      const maxVisible = phone ? 3 : 5;
      const visible = Math.max(1, Math.min(2 * n - 1, maxVisible));
      const more = n > (visible + 1) / 2;
      const room = (strip.parentElement?.clientWidth || window.innerWidth) - (more ? 80 : 0) - 2;
      bdWheel.slot = Math.max(84, Math.min(150, Math.floor(room / visible)));
      bdWheel.visible = visible;
      strip.style.setProperty('--slot', `${bdWheel.slot}px`);
      strip.style.setProperty('--visible', String(visible));
      strip.classList.toggle('has-more', more);
    }

    function renderBreakdownTabs() {
      const strip = document.getElementById('bdStrip');
      const row = bdTabsRow();
      if (!strip || !row) return;
      const items = siteContent.site.beforeAfter || [];
      strip.classList.toggle('hidden', items.length < 2);
      if (activeBdIndex >= items.length) activeBdIndex = 0;
      bdLayout();
      const spacer = '<span class="bd-spacer" aria-hidden="true"></span>';
      row.innerHTML = spacer + items.map((item, idx) => {
        const label = (currentLang === 'ar' ? item.tabAr : item.tabEn) || item.tabAr || item.tabEn || `#${idx + 1}`;
        return `<button type="button" data-bd-index="${idx}" class="bd-tab" title="${escapeHtml(label)}">${escapeHtml(label)}</button>`;
      }).join('') + spacer;
      bdMarkActive();
      bdCenterOn(activeBdIndex, false);
      bdUpdateFades();
    }

    // Pick the slide whose name stopped in the red box.
    function bdSettle() {
      if (bdWheel.dragging) return;
      const idx = bdNearestIndex();
      if (idx !== activeBdIndex) {
        activeBdIndex = idx;
        bdMarkActive();
        renderBreakdown();
      }
    }

    function initBreakdownStrip() {
      const row = bdTabsRow();
      if (!row) return;
      const rtl = () => document.documentElement.dir === 'rtl';
      const n = () => (siteContent.site.beforeAfter || []).length;
      const go = (idx) => bdCenterOn(Math.max(0, Math.min(n() - 1, idx)), true);

      row.addEventListener('scroll', () => {
        bdUpdateFades();
        clearTimeout(bdWheel.settleTimer);
        bdWheel.settleTimer = setTimeout(bdSettle, 140);
      }, { passive: true });

      document.getElementById('bdPrev')?.addEventListener('click', () => go(activeBdIndex - 1));
      document.getElementById('bdNext')?.addEventListener('click', () => go(activeBdIndex + 1));

      // Mouse wheel: one name per notch (a trackpad's stream of small steps is spaced out).
      let wheelLock = 0;
      row.addEventListener('wheel', (e) => {
        const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
        const d = sideways ? e.deltaX : e.deltaY;
        if (!d) return;
        e.preventDefault();
        const now = performance.now();
        if (now < wheelLock) return;
        wheelLock = now + 220;
        // Down / right moves to the next name; a sideways swipe follows the page direction.
        const step = (sideways && rtl() ? -d : d) > 0 ? 1 : -1;
        go(bdNearestIndex() + step);
      }, { passive: false });

      // Drag with the mouse (touch screens swipe natively and snap by themselves).
      let downX = null, startLeft = 0;
      row.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        downX = e.clientX; startLeft = row.scrollLeft; bdWheel.dragged = false;
      });
      window.addEventListener('pointermove', (e) => {
        if (downX === null) return;
        const dx = e.clientX - downX;
        if (!bdWheel.dragged && Math.abs(dx) < 5) return;
        bdWheel.dragged = true;
        bdWheel.dragging = true;
        row.classList.add('is-dragging');
        row.scrollLeft = startLeft - dx;
      });
      window.addEventListener('pointerup', () => {
        if (downX === null) return;
        downX = null;
        if (!bdWheel.dragging) return;
        bdWheel.dragging = false;
        row.classList.remove('is-dragging');
        go(bdNearestIndex()); // land on the closest name
        setTimeout(() => { bdWheel.dragged = false; }, 0);
      });

      // Clicking a name slides it into the red box.
      row.addEventListener('click', (e) => {
        if (bdWheel.dragged) return;
        const btn = e.target.closest('[data-bd-index]');
        if (btn) go(Number(btn.dataset.bdIndex));
      });

      window.addEventListener('resize', () => {
        if (!document.getElementById('bdStrip')?.classList.contains('hidden')) renderBreakdownTabs();
      });
    }

    function renderBreakdown() {
      const section = document.getElementById('breakdown');
      const items = siteContent.site.beforeAfter || [];
      section?.classList.toggle('hidden', items.length === 0);
      const item = items[activeBdIndex];
      if (!item) return;

      const beforeSrc = assetUrl(item.beforeImage);
      const afterSrc = assetUrl(item.afterImage);
      const beforeBadge = document.getElementById('bdBeforeBadge');
      const afterBadge = document.getElementById('bdAfterBadge');
      const captionEl = document.getElementById('bdCaption');
      if (beforeBadge) beforeBadge.textContent = item.beforeLabel || 'BEFORE';
      if (afterBadge) afterBadge.textContent = item.afterLabel || 'AFTER';
      if (captionEl) captionEl.textContent = (currentLang === 'ar' ? item.captionAr : item.captionEn) || item.captionAr || item.captionEn || '';

      const beforeLayer = document.getElementById('bdBeforeLayer');
      const afterLayer = document.getElementById('bdAfterLayer');
      if (!beforeLayer || !afterLayer) return;

      beforeLayer.innerHTML = beforeSrc
        ? `<img src="${escapeHtml(beforeSrc)}" class="w-full h-full object-cover" alt="Before" />`
        : `<div class="w-full h-full flex flex-col items-center justify-center bg-[#15151C] text-zinc-400 text-sm p-6 text-center">
            ${SVG_ICONS.gridPlaceholder}
            <div class="font-bold text-white">${escapeHtml(item.beforeLabel || 'BEFORE')}</div>
           </div>`;

      afterLayer.innerHTML = afterSrc
        ? `<img src="${escapeHtml(afterSrc)}" class="w-full h-full object-cover" alt="After" />`
        : `<div class="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#231015] to-[#0D0D12] text-zinc-300 text-sm p-6 text-center">
            ${SVG_ICONS.sparkPlaceholder}
            <div class="font-bold text-white">${escapeHtml(item.afterLabel || 'AFTER')}</div>
           </div>`;
    }

    function initCompareSlider() {
      const container = document.getElementById('compareContainer');
      const beforeLayer = document.getElementById('bdBeforeLayer');
      const divider = document.getElementById('compareDivider');
      if (!container || !beforeLayer || !divider) return;

      let dragging = false;
      const updatePos = (clientX) => {
        const rect = container.getBoundingClientRect();
        const pct = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
        beforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
        divider.style.left = `${pct}%`;
      };

      container.addEventListener('mousedown', (e) => { dragging = true; updatePos(e.clientX); });
      window.addEventListener('mousemove', (e) => { if (dragging) updatePos(e.clientX); });
      window.addEventListener('mouseup', () => { dragging = false; });

      container.addEventListener('touchstart', (e) => { dragging = true; updatePos(e.touches[0].clientX); }, { passive: true });
      container.addEventListener('touchmove', (e) => { if (dragging) updatePos(e.touches[0].clientX); }, { passive: true });
      container.addEventListener('touchend', () => { dragging = false; });
    }

    // ==================== 11. CONTACT LINKS & SHOWREEL ====================
    function applyContactLinks() {
      const contact = siteContent.site.contact || {};
      document.querySelectorAll('[data-contact]').forEach((a) => {
        const key = a.dataset.contact;
        let value = String(contact[key] || '').trim();
        if (value && key === 'email') value = `mailto:${value.replace(/^mailto:/i, '')}`;
        if (value && key === 'whatsapp' && !/^https?:/i.test(value)) value = `https://wa.me/${value.replace(/\D/g, '')}`;
        if (value && !/^(https?:|mailto:)/i.test(value)) value = ''; // only real web or email links
        a.classList.toggle('hidden', !value);
        if (value) a.href = value;
        if (key === 'email' && value) a.title = value.replace(/^mailto:/i, '');
      });
    }


    // ==================== 12. HERO NAME & LANGUAGE ====================
    /**
     * Medium-Weight Hero Name with Moving Thin Outer Stroke Only (Zero Inner Intersections)
     * Syncs text & exact SVG viewBox and animates only the thin sky-blue outer stroke continuously.
     */
    let heroNameBounds = { x: 0, y: 0, w: 600, h: 96 };
    let heroNameMeasureRaf = null;
    let heroNameStrokeRaf = null;
    let heroNameVisible = true;

    function updateHeroStrokeThemeColors() {
      const baseStroke = '#80CCFF';
      const peakStroke = '#E0F4FF';
      ['hms0', 'hms1', 'hms2', 'hms4', 'hms5', 'hms6'].forEach((id) => {
        document.getElementById(id)?.setAttribute('stop-color', baseStroke);
      });
      document.getElementById('hms3')?.setAttribute('stop-color', peakStroke);
    }

    function startHeroNameStrokeLoop() {
      if (heroNameStrokeRaf) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const grad = document.getElementById('heroMovingStrokeGrad');
      const stops = [0, 1, 2, 3, 4, 5, 6].map((i) => document.getElementById(`hms${i}`));
      if (!grad || !stops[0]) return;

      const clamp01 = (v) => Math.max(0, Math.min(1, v));
      const cycleMs = 3400;

      function tick(now) {
        heroNameStrokeRaf = requestAnimationFrame(tick);
        if (document.hidden || !heroNameVisible) return;

        const t = (now % cycleMs) / cycleMs; // 0 -> 1 continuous smooth sweep
        const center = -0.22 + t * 1.44;     // Sweeps cleanly across the entire word width

        const { x, y, w, h } = heroNameBounds;
        const isRtl = currentLang === 'ar';
        grad.setAttribute('x1', (isRtl ? x + w : x).toFixed(1));
        grad.setAttribute('y1', y.toFixed(1));
        grad.setAttribute('x2', (isRtl ? x : x + w).toFixed(1));
        grad.setAttribute('y2', (y + h * 0.15).toFixed(1));

        const p1 = clamp01(center - 0.22);
        const p2 = clamp01(center - 0.08);
        const p3 = clamp01(center);
        const p4 = clamp01(center + 0.08);
        const p5 = clamp01(center + 0.22);

        stops[1]?.setAttribute('offset', `${(p1 * 100).toFixed(2)}%`);
        stops[2]?.setAttribute('offset', `${(p2 * 100).toFixed(2)}%`);
        stops[3]?.setAttribute('offset', `${(p3 * 100).toFixed(2)}%`);
        stops[4]?.setAttribute('offset', `${(p4 * 100).toFixed(2)}%`);
        stops[5]?.setAttribute('offset', `${(p5 * 100).toFixed(2)}%`);
      }

      heroNameStrokeRaf = requestAnimationFrame(tick);
    }

    function syncHeroNameSvg() {
      const svg = document.getElementById('heroNameSvg');
      const firstEl = document.getElementById('heroFirstSpan');
      const lastEl = document.getElementById('heroLastSpan');
      const fillText = document.getElementById('heroNameFillText');
      if (!svg || !firstEl || !lastEl || !fillText) return;

      const firstVal = firstEl.textContent.trim();
      const lastVal = lastEl.textContent.trim();
      const dir = currentLang === 'ar' ? 'rtl' : 'ltr';

      svg.querySelectorAll('text').forEach((t) => {
        t.setAttribute('direction', dir);
        t.setAttribute('text-anchor', 'start');
        const fSpan = t.querySelector('.svg-hero-first');
        const lSpan = t.querySelector('.svg-hero-last');
        if (fSpan) fSpan.textContent = firstVal;
        if (lSpan) lSpan.textContent = lastVal;
      });

      svg.setAttribute('aria-label', `${firstVal} ${lastVal}`);
      updateHeroStrokeThemeColors();

      if (heroNameMeasureRaf) cancelAnimationFrame(heroNameMeasureRaf);
      heroNameMeasureRaf = requestAnimationFrame(() => {
        try {
          const bbox = fillText.getBBox();
          if (bbox && bbox.width > 10 && bbox.height > 10) {
            const padX = 12;
            const padY = 14;
            const vbX = bbox.x - padX;
            const vbY = bbox.y - padY;
            const vbW = bbox.width + padX * 2;
            const vbH = bbox.height + padY * 2;
            heroNameBounds = { x: vbX, y: vbY, w: vbW, h: vbH };
            svg.setAttribute('viewBox', `${vbX} ${vbY} ${vbW} ${vbH}`);
            svg.style.maxWidth = `${Math.ceil(vbW)}px`;
          }
        } catch (e) {}
        startHeroNameStrokeLoop();
      });
    }

    // ==================== SHOWREEL (SCROLL-GROW VIDEO) ====================
    // The video waits with a play button: it starts only when the visitor clicks it,
    // plays once (no loop), and a click after it ends starts it again from the
    // beginning. Scrolling away pauses it. On wide screens the
    // section is taller than the window and its stage sticks while you scroll
    // through it: the video grows from a card to full size as you scroll down,
    // holds, then shrinks again as you scroll away (and the reverse going up).
    // Phones and "reduce motion" get a plain 16:9 video instead.
    const reel = { kind: '', el: null, muted: true, volume: 80, playing: false };

    function reelSource(url) {
      if (!url) return null;
      const yt = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
      if (yt) return { kind: 'youtube', id: yt[1] };
      const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
      if (vm) return { kind: 'vimeo', id: vm[1] };
      if (/\.(mp4|webm|mov)(\?|#|$)/i.test(url)) return { kind: 'file', src: assetUrl(url) };
      return null;
    }

    // Tell the embedded player what to do (YouTube and Vimeo listen for postMessage).
    function reelCommand(action) {
      const { kind, el } = reel;
      if (!el) return;
      if (kind === 'file') {
        if (action === 'play') el.play().catch(() => {});
        if (action === 'pause') el.pause();
        if (action === 'mute') el.muted = true;
        if (action === 'unmute' || action === 'volume') { el.muted = false; el.volume = reel.volume / 100; }
        return;
      }
      const win = el.contentWindow;
      if (!win) return;
      if (kind === 'youtube') {
        const func = { play: 'playVideo', pause: 'pauseVideo', mute: 'mute', unmute: 'unMute', volume: 'unMute' }[action];
        win.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');
        if (action === 'unmute' || action === 'volume') win.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [reel.volume] }), '*');
      } else if (kind === 'vimeo') {
        if (action === 'play' || action === 'pause') win.postMessage({ method: action }, '*');
        if (action === 'mute') win.postMessage({ method: 'setVolume', value: 0 }, '*');
        if (action === 'unmute' || action === 'volume') win.postMessage({ method: 'setVolume', value: reel.volume / 100 }, '*');
      }
    }

    function updateReelLabels() {
      const soundBtn = document.getElementById('reelSoundBtn');
      if (soundBtn) {
        const label = t(reel.muted ? 'reelSoundOff' : 'reelSoundOn');
        soundBtn.title = label;
        soundBtn.setAttribute('aria-label', label);
        soundBtn.setAttribute('aria-pressed', String(!reel.muted));
      }
      const slider = document.getElementById('reelVolume');
      if (slider) {
        const v = reel.muted ? 0 : reel.volume;
        slider.style.setProperty('--vol', `${v}%`);
        slider.style.setProperty('--v', String(v / 100));
        slider.setAttribute('aria-valuenow', String(v));
        slider.setAttribute('aria-valuetext', `${v}%`);
        slider.setAttribute('aria-label', t('reelVolumeTitle'));
      }
      document.getElementById('reelFrame')?.classList.toggle('is-paused', !reel.playing && !!reel.el);
    }

    // Progress line on the video's bottom edge (uploaded files and .mp4 links only:
    // YouTube and Vimeo do not report their time here). Click or drag to jump;
    // arrow keys move 5 seconds.
    function initReelProgress(frame, video) {
      const bar = document.getElementById('reelProgress');
      if (!bar) return;
      frame.classList.add('has-progress');
      let raf = 0;
      const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
      const draw = () => {
        const d = video.duration;
        const ratio = d > 0 ? Math.min(1, video.currentTime / d) : 0;
        bar.style.setProperty('--p', String(ratio));
        bar.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
        bar.setAttribute('aria-valuetext', d > 0 ? `${fmt(video.currentTime)} / ${fmt(d)}` : '0:00');
      };
      // Smooth while playing; one update for every other change.
      const loop = () => { draw(); raf = video.paused ? 0 : requestAnimationFrame(loop); };
      video.addEventListener('play', () => { if (!raf) raf = requestAnimationFrame(loop); });
      ['timeupdate', 'seeked', 'loadedmetadata', 'ended', 'pause'].forEach((ev) => video.addEventListener(ev, draw));

      const seekTo = (ratio) => {
        if (!(video.duration > 0)) return;
        video.currentTime = Math.min(1, Math.max(0, ratio)) * video.duration;
        draw();
      };
      const fromPointer = (e) => {
        const r = bar.getBoundingClientRect();
        seekTo((e.clientX - r.left) / r.width);
      };
      bar.addEventListener('click', (e) => e.stopPropagation()); // seeking is not a play/pause click
      bar.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        bar.setPointerCapture(e.pointerId);
        bar.classList.add('is-dragging');
        fromPointer(e);
      });
      bar.addEventListener('pointermove', (e) => { if (bar.hasPointerCapture(e.pointerId)) fromPointer(e); });
      const stop = () => bar.classList.remove('is-dragging');
      bar.addEventListener('pointerup', stop);
      bar.addEventListener('pointercancel', stop);
      bar.addEventListener('keydown', (e) => {
        const d = video.duration;
        if (!(d > 0)) return;
        const steps = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 };
        if (e.key in steps) seekTo((video.currentTime + steps[e.key]) / d);
        else if (e.key === 'Home') seekTo(0);
        else if (e.key === 'End') seekTo(1);
        else return;
        e.preventDefault();
      });
      draw();
    }

    function initShowreel() {
      const section = document.getElementById('showreel');
      const frame = document.getElementById('reelFrame');
      const media = document.getElementById('reelMedia');
      const head = document.getElementById('reelHead');
      if (!section || !frame || !media) return;

      // ---- video ----
      const src = reelSource(siteContent.site.showreelUrl);
      if (src) {
        reel.kind = src.kind;
        if (src.kind === 'file') {
          media.innerHTML = `<video muted playsinline preload="metadata" src="${escapeHtml(src.src)}"></video>`;
        } else if (src.kind === 'youtube') {
          const q = `autoplay=0&mute=1&controls=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
          media.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${src.id}?${q}" title="Showreel" allow="autoplay; encrypted-media; picture-in-picture" tabindex="-1"></iframe>`;
        } else {
          media.innerHTML = `<iframe src="https://player.vimeo.com/video/${src.id}?autoplay=0&muted=1&loop=0&controls=0&title=0&byline=0&portrait=0&dnt=1" title="Showreel" allow="autoplay; fullscreen; picture-in-picture" tabindex="-1"></iframe>`;
        }
        reel.el = media.firstElementChild;
        // Embedded players need a moment before they accept commands.
        if (reel.kind !== 'file') reel.el.addEventListener('load', () => setTimeout(() => reelCommand('mute'), 400));
        if (reel.kind === 'file') initReelProgress(frame, reel.el);
        // Played to the end: show the play button again (the next click starts over).
        if (reel.kind === 'file') reel.el.addEventListener('ended', () => { reel.playing = false; updateReelLabels(); });

        // Scrolling away pauses it; it does not start again on its own.
        new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting && reel.playing) {
            reel.playing = false;
            reelCommand('pause');
            updateReelLabels();
          }
        }, { threshold: 0.15 }).observe(frame);
      }

      // ---- sound & pause controls (on the video) ----
      const toggleSound = () => {
        reel.muted = !reel.muted;
        reelCommand(reel.muted ? 'mute' : 'unmute');
        updateReelLabels();
      };
      document.getElementById('reelSoundBtn')?.addEventListener('click', toggleSound);

      // The sound panel sits on the video. Mouse: it shows on hover (CSS).
      // Touch: a tap on a stopped video plays it; while it plays, the first tap shows
      // the panel for a few seconds and a tap while it shows pauses it.
      const volUi = document.getElementById('reelVolUi');
      let uiTimer = 0;
      const showUi = () => {
        frame.classList.add('ui-on');
        clearTimeout(uiTimer);
        uiTimer = setTimeout(() => frame.classList.remove('ui-on'), 3000);
      };
      let lastPointer = 'mouse';
      frame.addEventListener('pointerdown', (e) => { lastPointer = e.pointerType; });
      volUi?.addEventListener('click', (e) => e.stopPropagation());
      // Clicking the video plays it; clicking again pauses it. After the end,
      // play() on a finished video starts it from the beginning.
      frame.addEventListener('click', () => {
        if (lastPointer === 'touch') {
          const wasShown = frame.classList.contains('ui-on');
          showUi();
          if (reel.playing && !wasShown) return;
        }
        if (!reel.el) return;
        reel.playing = !reel.playing;
        reelCommand(reel.playing ? 'play' : 'pause');
        updateReelLabels();
      });

      // Vertical volume bar: top = 100, bottom = mute. 0 mutes; any other value unmutes.
      const setVolume = (v) => {
        v = Math.round(Math.min(100, Math.max(0, v)));
        if (v === 0) {
          reel.muted = true;
          reelCommand('mute');
        } else {
          reel.volume = v;
          reel.muted = false;
          reelCommand('volume');
        }
        updateReelLabels();
      };
      const slider = document.getElementById('reelVolume');
      if (slider) {
        const fromPointer = (e) => {
          // The ends are 7px in (half the thumb), so the very bottom is a clean mute and the top is 100.
          const r = slider.getBoundingClientRect();
          setVolume((r.bottom - 7 - e.clientY) / (r.height - 14) * 100);
        };
        slider.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          slider.setPointerCapture(e.pointerId);
          fromPointer(e);
          showUi();
        });
        slider.addEventListener('pointermove', (e) => {
          if (slider.hasPointerCapture(e.pointerId)) { fromPointer(e); showUi(); }
        });
        slider.addEventListener('keydown', (e) => {
          const cur = reel.muted ? 0 : reel.volume;
          const steps = { ArrowUp: 10, ArrowRight: 10, PageUp: 10, ArrowDown: -10, ArrowLeft: -10, PageDown: -10 };
          if (e.key in steps) setVolume(cur + steps[e.key]);
          else if (e.key === 'Home') setVolume(0);
          else if (e.key === 'End') setVolume(100);
          else return;
          e.preventDefault();
        });
      }
      updateReelLabels();

      // ---- scroll-grow animation ----
      const wide = window.matchMedia('(min-width: 768px)');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
      const clamp01 = (v) => Math.min(1, Math.max(0, v));
      const ease = (v) => v * v * (3 - 2 * v); // smoothstep
      const CARD = 0.62;      // card size at the start, as a share of full size
      const TOP_SPACE = 104;  // keep the full-size video below the floating top menu
      const RESERVE = 40;     // space kept under the full-size video
      const GUTTER = 32;      // space at the screen sides when full size
      let frameReq = 0;

      const layout = () => {
        frameReq = 0;
        const animated = wide.matches && !reduce.matches;
        section.classList.toggle('reel-section--static', !animated);
        if (!animated) {
          [frame, media, head].forEach((el) => el && el.removeAttribute('style'));
          return;
        }
        const vw = document.documentElement.clientWidth;
        const vh = window.innerHeight;
        const room = Math.max(160, vh - TOP_SPACE - RESERVE);
        const fh = Math.min((vw - GUTTER * 2) * 9 / 16, room);
        const fw = fh * 16 / 9;
        const top = TOP_SPACE + (room - fh) / 2;
        const left = (vw - fw) / 2;

        const r = section.getBoundingClientRect();
        const travel = Math.max(1, r.height - vh); // how long the stage stays stuck
        const grow = clamp01((vh * 0.65 - r.top) / (vh * 0.65 + travel * 0.35));
        const shrink = clamp01((-r.top - travel * 0.72) / (travel * 0.28 + vh * 0.5));
        const p = Math.min(ease(grow), 1 - ease(shrink));

        const scale = CARD + (1 - CARD) * p;
        const ix = fw * (1 - scale) / 2;
        const iy = fh * (1 - scale) / 2;
        frame.style.cssText = `top:${top}px;left:${left}px;width:${fw}px;height:${fh}px;clip-path:inset(${iy}px ${ix}px ${iy}px ${ix}px);--ix:${ix}px;--iy:${iy}px;`;
        media.style.transform = `scale(${0.74 + 0.26 * p})`;

        // Heading sits above the card's start corner and fades as the video fills the frame.
        const rtl = document.documentElement.dir === 'rtl';
        if (head) {
          const hx = rtl ? (vw - (left + fw - ix)) : (left + ix);
          head.style.cssText = `top:${Math.max(16, top + iy - head.offsetHeight - 14)}px;${rtl ? 'right' : 'left'}:${hx}px;opacity:${clamp01(1 - p * 1.6)};`;
        }
      };
      const schedule = () => { if (!frameReq) frameReq = requestAnimationFrame(layout); };
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      wide.addEventListener?.('change', schedule);
      reduce.addEventListener?.('change', schedule);
      reel.relayout = schedule; // language switch flips the corners
      layout();

      // Menu links to #showreel land where the video is full size, not at the
      // start of the section where it is still a small card.
      document.querySelectorAll('a[href="#showreel"]').forEach((a) => a.addEventListener('click', (e) => {
        if (section.classList.contains('reel-section--static')) return;
        e.preventDefault();
        const travel = Math.max(0, section.offsetHeight - window.innerHeight);
        const y = section.getBoundingClientRect().top + window.scrollY + travel * 0.5;
        window.scrollTo({ top: y, behavior: reduce.matches ? 'auto' : 'smooth' });
        history.replaceState(null, '', '#showreel');
      }));
    }

    // ==================== HERO NUMBERS ====================
    // Built from content/sections/hero.json → stats.
    function renderHeroStats() {
      const wrap = document.getElementById('heroStats');
      if (!wrap) return;
      const stats = Array.isArray(siteContent.site.stats) ? siteContent.site.stats : [];
      wrap.classList.toggle('hidden', stats.length === 0);
      wrap.innerHTML = stats.map((s) => {
        return `<div>
            <div class="font-display text-2xl sm:text-3xl font-black text-white"><span>${escapeHtml(String(s.number ?? ''))}</span><span class="text-crimson">${escapeHtml(s.suffix || '')}</span></div>
            <div class="text-xs text-zinc-400 mt-0.5" data-stat-label-ar="${escapeHtml(s.labelAr || '')}" data-stat-label-en="${escapeHtml(s.labelEn || s.labelAr || '')}"></div>
          </div>`;
      }).join('');
      updateHeroStatLabels();
    }

    // ==================== AVAILABILITY BADGE ====================
    // Switch in Pages CMS (2. Hero → Available for work): green dot and the
    // "available" text when on, red dot and the "not available" text when off.
    function applyAvailability() {
      const available = siteContent.site.available !== false;
      // One badge in the desktop header and one in the phone header.
      document.querySelectorAll('[data-avail]').forEach((badge) => {
        const text = badge.querySelector('[data-avail-text]');
        if (text) text.textContent = t(available ? 'heroBadge' : 'heroBadgeBusy');
        const ping = badge.querySelector('[data-avail-ping]');
        const core = badge.querySelector('[data-avail-core]');
        if (ping) {
          ping.classList.toggle('bg-emerald-400', available);
          ping.classList.toggle('bg-red-500', !available);
          ping.classList.toggle('animate-ping', available); // only pulse while available
          ping.classList.toggle('hidden', !available);
        }
        if (core) {
          core.classList.toggle('bg-emerald-500', available);
          core.classList.toggle('bg-red-600', !available);
        }
      });
    }

    function updateHeroStatLabels() {
      document.querySelectorAll('#heroStats [data-stat-label-ar]').forEach((el) => {
        el.textContent = currentLang === 'en' ? el.dataset.statLabelEn : el.dataset.statLabelAr;
      });
    }

    function applyLanguage(lang) {
      currentLang = lang;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
        btn.textContent = lang === 'ar' ? 'EN' : 'عربي';
      });

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        const text = i18nDict[lang] && i18nDict[lang][key];
        if (text !== undefined) el.textContent = text;
      });
      document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const text = i18nDict[lang] && i18nDict[lang][el.dataset.i18nTitle];
        if (text !== undefined) el.title = text;
      });
      updateFrameVisibility();
      syncHeroNameSvg();
      renderFilters();
      renderProjects();
      renderBreakdownTabs();
      renderBreakdown();
      updateHeroStatLabels();
      applyAvailability();
      updateReelLabels();
      reel.relayout?.();
    }

    // ==================== 13. CLIPBOARD ====================
    async function copyTextToClipboard(text) {
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          return;
        } catch (error) {
          // Fall through to the legacy copy method below
        }
      }

      const temporaryInput = document.createElement('textarea');
      temporaryInput.value = text;
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } finally {
        temporaryInput.remove();
      }
      if (!copied) throw new Error('Clipboard copy was rejected by the browser.');
    }

    // ==================== 14. SKETCHFAB THUMBNAILS ====================
    // Projects with a Sketchfab model but no image use Sketchfab's own thumbnail
    async function fetchSketchfabThumbs() {
      for (const p of siteContent.projects) {
        const id = String(p.sketchfabId || '').replace(/[^a-zA-Z0-9]/g, '');
        if (!id || p.image || sketchfabThumbs[p.key]) continue;
        try {
          const res = await fetch(`https://sketchfab.com/oembed?url=https://sketchfab.com/models/${id}`);
          if (res.ok) {
            const data = await res.json();
            if (data.thumbnail_url) {
              sketchfabThumbs[p.key] = data.thumbnail_url;
              renderProjects();
            }
          }
        } catch (e) {}
      }
    }

    // ==================== 15. INITIALIZATION ====================
    // Start as soon as the page structure is ready, without waiting for the
    // Sketchfab embeds and other slow external content to finish loading
    async function initPortfolio() {
      try {
        // Visitor-only preference: the 3D lighting they picked on this device
        const savedLight = safeJsonParse(localStorage.getItem('etharHeroLighting'), null);
        if (savedLight) heroLightingState = { ...heroLightingState, ...savedLight };


        // Effects and the 3D logo do not depend on the content files
        initBlueCursorSparks();
        initWindGrid();
        initToolsRibbon();
        initBreakdownStrip();
        initHeroHudAlignment();
        initHero3D();
        initCompareSlider();

        try {
          await loadSiteContent();
        } catch (err) {
          console.error('Content load error:', err);
          showToast(t('contentError'));
        }
        // The Before & After wheel opens on its middle slide, so names show on both sides.
        activeBdIndex = Math.max(0, Math.floor(((siteContent.site.beforeAfter || []).length - 1) / 2));
        renderHeroStats();
        initShowreel();
        applyLanguage('ar');
        applyContactLinks();
        fetchSketchfabThumbs();

        // Re-measure Hero Name SVG cleanly once custom fonts finish loading & pause stroke loop off-screen
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => syncHeroNameSvg());
        }
        const heroNameStageEl = document.getElementById('heroNameStage');
        if (heroNameStageEl && 'IntersectionObserver' in window) {
          new IntersectionObserver((entries) => {
            heroNameVisible = entries[0]?.isIntersecting ?? true;
          }, { threshold: 0.01 }).observe(heroNameStageEl);
        }

        // Scroll Reveal Observer
        const io = new IntersectionObserver((entries) => {
          entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); });
        }, { threshold: 0.08 });
        document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

        // ===== BIND UI EVENTS =====
        // Hero 3D Wireframe Mode Buttons (Solid / Quads / Tris / Hybrid)
        document.querySelectorAll('.wf-mode-btn').forEach((btn) => {
          btn.addEventListener('click', () => applyWireframeMode(btn.dataset.wfMode));
        });

        // Hero 3D Lighting Panel Controls
        document.getElementById('heroLightPanelBtn')?.addEventListener('click', () => {
          document.getElementById('heroLightPanel')?.classList.toggle('hidden');
        });
        document.getElementById('closeHeroLightPanel')?.addEventListener('click', () => {
          document.getElementById('heroLightPanel')?.classList.add('hidden');
        });
        document.querySelectorAll('.light-preset-btn').forEach((btn) => {
          btn.addEventListener('click', () => applyLightPreset(btn.dataset.lightPreset));
        });
        document.getElementById('rangeKeyLight')?.addEventListener('input', (e) => {
          applyHeroLighting({ keyIntensity: parseFloat(e.target.value), preset: 'custom' });
        });
        document.getElementById('rangeAmbLight')?.addEventListener('input', (e) => {
          applyHeroLighting({ ambIntensity: parseFloat(e.target.value), preset: 'custom' });
        });
        document.getElementById('rangeLightAngle')?.addEventListener('input', (e) => {
          applyHeroLighting({ angleDeg: parseInt(e.target.value, 10), preset: 'custom' });
        });
        document.getElementById('pickerRimColor')?.addEventListener('input', (e) => {
          applyHeroLighting({ rimHex: e.target.value, preset: 'custom' });
        });
        document.querySelectorAll('.rim-swatch').forEach((btn) => {
          btn.addEventListener('click', () => applyHeroLighting({ rimHex: btn.dataset.rimHex, preset: 'custom' }));
        });

        // Hero Outer Frame Cycle (Cube+Ring / Cube / Ring / Off)
        document.getElementById('heroFrameToggle')?.addEventListener('click', () => {
          currentFrameMode = (currentFrameMode + 1) % 4;
          updateFrameVisibility();
        });

        // Hero Auto-Spin Toggle (Clean Red-Stroke SVG Pause/Play)
        document.getElementById('heroSpinToggle')?.addEventListener('click', () => {
          isAutoSpinning = !isAutoSpinning;
          const iconEl = document.getElementById('heroSpinIcon');
          if (iconEl) iconEl.innerHTML = isAutoSpinning ? SVG_ICONS.pause : SVG_ICONS.play;
        });

        // Language & Mobile Menu
        document.querySelectorAll('[data-lang-toggle]').forEach((btn) => btn.addEventListener('click', () => {
          applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
        }));
        document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
          document.getElementById('mobileMenu')?.classList.toggle('hidden');
        });
        document.querySelectorAll('.mobile-nav-link').forEach(a => a.addEventListener('click', () => {
          document.getElementById('mobileMenu')?.classList.add('hidden');
        }));

        // Portfolio Filters
        // (buttons are re-rendered, so listen on the bar)
        document.getElementById('filterBar')?.addEventListener('click', (e) => {
          const btn = e.target.closest('.filter-btn');
          if (!btn) return;
          activeFilter = btn.dataset.filter;
          renderFilters();
          renderProjects();
        });

        // Open a project (cards are re-rendered, so listen on the grid)
        document.getElementById('projectsGrid')?.addEventListener('click', (e) => {
          const target = e.target.closest('[data-open-project]');
          if (target) openProjectModal(target.dataset.openProject);
        });
        document.getElementById('closeProjectModalBtn')?.addEventListener('click', closeProjectModal);
        document.getElementById('projectModal')?.addEventListener('click', (e) => {
          if (e.target.id === 'projectModal') closeProjectModal();
        });

        // Sketchfab 3D Lab Model Switcher (MushroomTech & Sindbad)
        document.querySelectorAll('.sf-model-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.sfId;
            document.getElementById('sketchfabLabIframe').src = `https://sketchfab.com/models/${id}/embed?autospin=0.2&ui_theme=dark&dnt=1`;
            document.getElementById('sfLabTitle').textContent = btn.dataset.sfTitle;
            document.querySelectorAll('.sf-model-btn').forEach((b) => {
              const act = b === btn;
              b.classList.toggle('bg-crimson', act);
              b.classList.toggle('text-white', act);
              b.classList.toggle('bg-white/5', !act);
              b.classList.toggle('text-zinc-200', !act);
              const ic = b.querySelector('.sf-btn-icon');
              if (ic) ic.classList.toggle('icon-red', !act);
            });
          });
        });

        window.addEventListener('keydown', (e) => {
          if (e.key !== 'Escape') return;
          closeProjectModal();
        });

        // Email icon: let mailto open the email app, and also copy the address
        // so visitors without a default email app still get it
        document.getElementById('contactEmailLink')?.addEventListener('click', (e) => {
          const address = e.currentTarget.getAttribute('href').replace(/^mailto:/, '');
          const isAr = currentLang === 'ar';
          copyTextToClipboard(address).then(
            () => showToast(isAr ? `تم نسخ البريد: ${address}` : `Email copied: ${address}`),
            () => showToast(isAr ? `البريد: ${address}` : `Email: ${address}`)
          );
        });
      } catch (err) {
        console.error('Portfolio Init Error:', err);
      }
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPortfolio);
    else initPortfolio();
