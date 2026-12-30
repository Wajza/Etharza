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

    // ==================== 1. EMBEDDED STATE & INDEXEDDB STORAGE ====================
    const DB_NAME = 'EtharPortfolioAssetsDB_v2';
    const DB_STORE = 'assets';
    let assetMemoryCache = {};

    function safeJsonParse(raw, fallback) {
      if (!raw || typeof raw !== 'string') return fallback;
      try {
        const parsed = JSON.parse(raw);
        return parsed !== null && parsed !== undefined ? parsed : fallback;
      } catch (e) {
        return fallback;
      }
    }

    function openAssetDB() {
      return new Promise((resolve, reject) => {
        try {
          const req = indexedDB.open(DB_NAME, 1);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        } catch (err) { reject(err); }
      });
    }

    async function saveAsset(key, value) {
      assetMemoryCache[key] = value;
      try {
        const db = await openAssetDB();
        return new Promise((resolve) => {
          const tx = db.transaction(DB_STORE, 'readwrite');
          tx.objectStore(DB_STORE).put(value, key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        });
      } catch (e) { return false; }
    }

    async function loadAllAssets() {
      try {
        const db = await openAssetDB();
        return new Promise((resolve) => {
          const tx = db.transaction(DB_STORE, 'readonly');
          const store = tx.objectStore(DB_STORE);
          const result = {};
          const cursorReq = store.openCursor();
          cursorReq.onsuccess = (e) => {
            const cursor = e.target.result;
            if (cursor) {
              result[cursor.key] = cursor.value;
              cursor.continue();
            } else {
              resolve(result);
            }
          };
          cursorReq.onerror = () => resolve({});
        });
      } catch (e) { return {}; }
    }
    // ==================== 2. CLEAN RED & SKY-BLUE STROKE SVG ICONS REGISTRY ====================
    const SVG_ICONS = {
      sun: `<svg class="w-4 h-4 icon-red" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
      moon: `<svg class="w-4 h-4 icon-red" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
      pause: `<svg class="w-3.5 h-3.5 icon-red" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
      play: `<svg class="w-3.5 h-3.5 icon-red" viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
      frameBoth: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="12" cy="12" r="4"/></svg>`,
      frameCube: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>`,
      frameRing: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>`,
      frameOff: `<svg class="w-3.5 h-3.5 icon-sky" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>`,
      image: `<svg class="w-3.5 h-3.5 icon-red" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
      trash: `<svg class="w-3.5 h-3.5 icon-red" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>`,
      dragHandle: `<svg class="w-4 h-4 icon-sky" viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/></svg>`,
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

    // ==================== 4. LANGUAGE & TEXT DATA ====================
    let currentLang = 'ar';
    let deleteModeActive = false;
    let reorderModeActive = false;

    const i18nDict = {
      ar: {
        brandName: 'إيثار الزهراني',
        navLogoFirst: 'إيثار',
        navLogoLast: 'الزهراني',
        navWork: 'معرض الأعمال',
        navBreakdown: 'قبل وبعد',
        navLab: 'مختبر 3D',
        navSkills: 'المهارات',
        navContact: 'تواصل معي',
        navCv: 'السيرة الذاتية',
        navEditTexts: 'تعديل النصوص',
        btnShowreel: 'Showreel',
        watchShowreel: 'مشاهدة Showreel',
        heroBadge: 'متاحة لمشاريع التصميم 2D & 3D وتصميم المنتجات والبوثات والهويات — الدمام',
        heroSubtitle: 'PORTFOLIO • 2D & 3D VISUAL ARTIST',
        heroFirst: 'إيثار',
        heroLast: 'الزهراني',
        heroBio: 'متخصصة في تصميم الأعمال ثنائية وثلاثية الأبعاد ومتمكنة في مجال الذكاء الاصطناعي، أعمل على تحويل الأفكار إلى تجربة بصرية مدروسة واحترافية تعكس مضمون المشروع بدقة؛ من الهويات البصرية وتصميم المنتجات والبوثات إلى الإخراج البصري والرسوم الرقمية.',
        ctaExplore: 'استكشف أعمالي',
        ctaReel: 'شاهد Showreel',
        statDomains: 'تخصصات بصرية',
        statTools: 'برنامج ومحرك',
        statAdobe: 'شهادات Adobe Certified',
        statExperience: 'سنوات من الخبرة',
        uploadGlbBtn: 'إضافة مجسم GLB',
        dragHint: 'اسحب 360° • عجلة الماوس للتكبير • أو اسحب ملف GLB وأفلته هنا',
        certifiedLabel: 'شهادات واعتمادات رسمية:',
        hrsdOrg: 'وثيقة العمل الحر المعتمدة',
        hrsdRole: 'مصممة جرافيك معتمدة',
        badgeBootcamp: 'معسكرات همة الرقمية',
        workHeading: 'معرض الأعمال المختارة',
        workSub: 'مجموعة منتقاة تبدأ بأعمالي ثلاثية الأبعاد ثم التصميم والهويات — اضغطي على أي عمل لعرضه بملء الشاشة وبكامل تفاصيله.',
        pdfBtn: 'استخراج صور أعمالي من PDF',
        fAll: 'الكل', fChar: 'شخصيات 3D', fProd: 'منتجات 3D', fCine: 'مشاهد سينمائية', fBrand: 'جرافيك وهويات', f2d: 'رسم وموشن 2D', fAi: 'تصاميم AI',
        bdHeading: 'مراحل البناء: قبل وبعد',
        bdSub: 'اسحب المؤشر للمقارنة بين مراحل الـ Wireframe والسكتش وبين النتيجة النهائية.',
        labHeading: 'مختبر 3D التفاعلي — أعمالي الحقيقية',
        labSub: 'حرّك شخصية المشروم (MushroomTech) أو السندباد بزاوية 360° وتفحص التفاصيل والـ Wireframe مباشرة.',
        skillsHeading: 'البرامج والأدوات الإبداعية',
        skillsCertifiedHint: 'نقطة حمراء = شهادة Adobe معتمدة',
        contactHeading: 'عندك فكرة مشروع؟ خلينا نحولها لواقع بصري',
        contactSub: 'سواء كنت تبحث عن تصميم منتج ثلاثي الأبعاد، بوث معرض احترافي، هوية بصرية متكاملة، أو عمل فني رقمي — يسعدني تواصلك!',
        locationVal: 'الدمام، المملكة العربية السعودية',
        cvHeading: 'السيرة الذاتية (CV)',
        cvSub: 'ملخص الخبرات والشهادات المعتمدة — يمكنك إرفاق ملف سيرتك الذاتية وتحديثه في أي وقت.'
      },
      en: {
        brandName: 'Ethar Al Zahrani',
        navLogoFirst: 'ETHAR',
        navLogoLast: 'AL ZAHRANI',
        navWork: 'Portfolio',
        navBreakdown: 'Before & After',
        navLab: '3D Lab',
        navSkills: 'Skills',
        navContact: 'Contact',
        navCv: 'Resume / CV',
        navEditTexts: 'Edit Texts',
        btnShowreel: 'Showreel',
        watchShowreel: 'Watch Showreel',
        heroBadge: 'Available for 2D & 3D Design, Product Visualization, Booths & Branding — Dammam',
        heroSubtitle: 'PORTFOLIO • 2D & 3D VISUAL ARTIST',
        heroFirst: 'ETHAR',
        heroLast: 'AL ZAHRANI',
        heroBio: 'Specialized in 2D & 3D design and proficient in Artificial Intelligence (AI), I create visuals that reflect the idea clearly—combining thoughtful design with artistic precision across brand identities, product modeling, and exhibition booths.',
        ctaExplore: 'Explore My Work',
        ctaReel: 'Watch Showreel',
        statDomains: 'Visual Disciplines',
        statTools: 'Tools & Engines',
        statAdobe: 'Adobe Certified',
        statExperience: 'Years of Experience',
        uploadGlbBtn: 'Upload GLB',
        dragHint: 'Drag 360° • Scroll to Zoom • Drop any .GLB file here',
        certifiedLabel: 'Official Accreditations:',
        hrsdOrg: 'Certified Freelance Practitioner',
        hrsdRole: 'Certified Graphic Designer',
        badgeBootcamp: 'Digital Hemam Bootcamps',
        workHeading: 'Selected Portfolio',
        workSub: 'Curated showcase starting with 3D works followed by branding & 2D art — click any project to view full-screen details.',
        pdfBtn: 'Extract Real Artworks from PDF',
        fAll: 'All', fChar: '3D Characters', fProd: '3D Products', fCine: 'Cinematics', fBrand: 'Branding', f2d: '2D & Motion', fAi: 'AI Visuals',
        bdHeading: 'Process Breakdown: Before & After',
        bdSub: 'Drag the slider to compare Wireframe / Sketch stages against the final polished render.',
        labHeading: 'Interactive 3D Lab — Real Models',
        labSub: 'Rotate MushroomTech or Sindbad in real-time 360° and inspect topology directly.',
        skillsHeading: 'Creative Software & Toolkit',
        skillsCertifiedHint: 'Red Dot = Adobe Certified',
        contactHeading: 'Have a project in mind? Let’s visualize it.',
        contactSub: 'Whether you need a 3D product render, exhibition booth design, full brand identity, or digital artwork — let’s talk!',
        locationVal: 'Dammam, Saudi Arabia',
        cvHeading: 'Curriculum Vitae (CV)',
        cvSub: 'Summary of certifications & experience — attach or update your CV file anytime.'
      }
    };

    // ==================== 5. PORTFOLIO PROJECTS DATA (3D WORKS FIRST BY DEFAULT) ====================
    const defaultProjectsData = [
      // --- 3D Exhibition Booths, Products & Visual Works ---
      { id: 'octanorm_booth', cat: 'products', isInteractiveGlb: true, titleAr: 'بوث معرض OCTANORM 2×2m — تفاعلي 3D', titleEn: 'Exhibition Stand OCTANORM 2×2m — Interactive 3D', descAr: 'تصميم وتنفيذ بوث معرض ثلاثي الأبعاد بنظام OCTANORM مقاس 2×2 متر مع تفاصيل الإضاءة والواجهات. اضغطي لتفحصه ورفع ملف الـ GLB الأصلي مباشرة للعرض التفاعلي 360°.', descEn: 'Interactive 3D exhibition stand (OCTANORM 2×2m) featuring modular framing and camera/product display details. Click to inspect and drop the original .GLB file.', tools: ['Blender', 'Maya', 'Substance Painter'], url: 'https://www.behance.net/ethaar', accent: '#026AA2' },
      { id: 'mushrotech', cat: 'characters', pdfPage: 17, sketchfabId: '7e84293498a246ed901fd2ee76937a10', titleAr: 'شخصية MushroomTech (المشروم)', titleEn: 'MushroomTech — 3D Model', descAr: 'شخصية روبوتية مستلهمة من الفطر تجمع بين الطبيعة والميكانيكا، مهيأة للعرض التفاعلي 360°.', descEn: 'Robotic mushroom 3D model combining organic silhouettes with hard-surface detailing.', tools: ['Maya', 'Substance Painter', 'Photoshop'], url: 'https://sketchfab.com/3d-models/mushroomtech-7e84293498a246ed901fd2ee76937a10', accent: '#C00000' },
      { id: 'sindbad', cat: 'characters', pdfPage: 19, sketchfabId: 'c6af19dc9d6a492cb5339c8e16e32ac0', titleAr: 'Sindbad & Imp — السندباد والجني', titleEn: 'Sindbad & Imp — 3D Character', descAr: 'مجسم ثلاثي الأبعاد لشخصية السندباد والجني مهيأ للعرض التفاعلي بزاوية 360° مع تفاصيل الخامات والإضاءة.', descEn: 'Interactive 3D character model of Sindbad and the Imp with detailed PBR textures and real-time 360° inspection.', tools: ['Maya', 'ZBrush', 'Substance Painter'], url: 'https://sketchfab.com/3d-models/sindbad-c6af19dc9d6a492cb5339c8e16e32ac0', accent: '#C00000' },
      { id: 'fajr', cat: 'characters', pdfPage: 16, titleAr: 'شخصية FAJR الواقعية', titleEn: 'FAJR — Realistic 3D Character', descAr: 'نمذجة ونحت وتوبولوجي دقيق لوجه شخصية واقعية مع تفاصيل البشرة والشعر والإضاءة.', descEn: 'High-detail realistic character bust showcasing clean quad topology, skin shading, and grooming.', tools: ['Maya', 'ZBrush', 'Substance Painter'], url: 'https://www.artstation.com/ethar', accent: '#C00000' },
      { id: 'chessmonster', cat: 'characters', pdfPage: 18, titleAr: 'تمثال Chess Monster', titleEn: 'Chess Monster — Dark Sculpt', descAr: 'نحت داكن بتفاصيل تشريحية وإضاءة حمراء حادة تبرز خامات القماش والسلاسل المعدنية.', descEn: 'Dark fantasy bust sculpture featuring crimson rim lighting, chain details, and woven textures.', tools: ['ZBrush', 'Photoshop'], url: 'https://www.artstation.com/ethar', accent: '#C00000' },
      { id: 'inbetween', cat: 'cinematic', pdfPage: 25, isVideo: true, titleAr: 'فيلم "بين البين" — مرشحة لجائزة وعي', titleEn: "In Between — Wa'ai Award Nominee", descAr: 'مشهد سينمائي توعوي قصير مرشح لجائزة وعي من وزارة الصحة يتناول اضطراب ثنائي القطب بأسلوب إضاءة درامي عبر Unreal Engine.', descEn: "Short awareness cinematic nominated for the Ministry of Health Wa'ai Award, crafted in Unreal Engine.", tools: ['Unreal Engine 5', 'DaVinci Resolve'], url: 'https://www.artstation.com/artwork/WBe1ON', accent: '#80CCFF' },
      { id: 'artstation_vjdnvx', cat: 'cinematic', pdfPage: 22, isVideo: true, titleAr: 'عمل فني مميز — ArtStation Showcase', titleEn: 'Featured 3D Artwork — ArtStation', descAr: 'مشروع فني ثلاثي الأبعاد يستعرض الإخراج البصري، الإضاءة السينمائية، وتفاصيل الخامات.', descEn: 'Featured 3D project on ArtStation highlighting lighting composition and detailed shading.', tools: ['Unreal Engine 5', 'Maya', 'Photoshop'], url: 'https://www.artstation.com/artwork/vJDNvx', accent: '#C00000' },
      { id: 'nobodywins', cat: 'cinematic', pdfPage: 22, titleAr: 'مشهد Nobody Wins In War', titleEn: 'Nobody Wins In War — UE5 Scene', descAr: 'بيئة سينمائية درامية وسط الضباب الناري والشرر المتطاير بتكوين بصري يروي قصة ما بعد المعركة.', descEn: 'Dramatic Unreal Engine 5 environment enveloped in fiery atmospheric fog and embers.', tools: ['Unreal Engine 5', 'Photoshop'], url: 'https://www.artstation.com/ethar', accent: '#C00000' },
      { id: 'safehouse', cat: 'cinematic', pdfPage: 24, titleAr: 'مشهد Safe House', titleEn: 'Safe House — Cinematic Shot', descAr: 'لقطة مقربة لجهاز لاسلكي بإضاءة حمراء وعمق ميدان سينمائي عبر Unreal Engine.', descEn: 'Close-up cinematic shot of a tactical radio transceiver lit with moody red key light.', tools: ['Unreal Engine 5'], url: 'https://www.artstation.com/ethar', accent: '#C00000' },
      { id: 'instax', cat: 'products', pdfPage: 10, titleAr: 'كاميرا Fujifilm Instax SQ1', titleEn: 'Fujifilm Instax Square SQ1', descAr: 'نمذجة دقيقة لمنتج كاميرا Instax SQ1 بجميع زواياها وتفاصيل الملمس البلاستيكي والعدسة الزجاجية.', descEn: 'Precision 3D product modeling and realistic PBR texturing for Fujifilm Instax Square SQ1.', tools: ['Maya', 'Substance Painter', 'Photoshop'], url: 'https://www.behance.net/ethaar', accent: '#80CCFF' },
      { id: 'xppen', cat: 'products', pdfPage: 12, titleAr: 'شاشة وقلم XP-Pen Artist 22', titleEn: 'XP-Pen Artist 22 — 3D Product', descAr: 'تصميم ثلاثي الأبعاد لشاشة الرسم وقلم XP-Pen بإضاءة استوديو احترافية تبرز الانعكاسات.', descEn: 'Sleek studio product visualization for XP-Pen Artist 22 display and stylus.', tools: ['Maya', 'Substance Painter', 'Photoshop'], url: 'https://www.behance.net/ethaar', accent: '#80CCFF' },
      { id: 'nd93', cat: 'products', pdfPage: 14, titleAr: 'ملابس اليوم الوطني السعودي 93', titleEn: 'Saudi National Day 93 Apparel', descAr: 'تصميم وعرض ثلاثي الأبعاد لتيشيرتات مستوحاة من رؤية 2030 ومشروع ذا لاين.', descEn: '3D apparel visualization celebrating Saudi National Day 93 and Vision 2030.', tools: ['Photoshop'], url: 'https://www.behance.net/ethaar', accent: '#10B981' },
      // --- Branding, 2D Art & AI Works After 3D ---
      { id: 'raya', cat: 'branding', pdfPage: 5, titleAr: 'هوية وتغليف Ice Tea RAYA', titleEn: 'Ice Tea RAYA — Brand Identity', descAr: 'هوية بصرية متكاملة وتصميم عبوات ومنصات عرض ثلاثية الأبعاد لمشروب شاي مثلج.', descEn: 'Complete packaging, visual identity, and promotional displays for RAYA Ice Tea.', tools: ['Illustrator', 'Photoshop'], url: 'https://www.behance.net/ethaar', accent: '#80CCFF' },
      { id: 'awali', cat: 'branding', pdfPage: 6, titleAr: 'هوية عوالي المتحدة', titleEn: 'Awali United — Brand Identity', descAr: 'تصميم الهوية المؤسسية والمطبوعات والبروشورات لشركة عوالي المتحدة لخدمات السيارات.', descEn: 'Corporate identity, stationery, and brochures for Awali United Car Services.', tools: ['Illustrator', 'Photoshop'], url: 'https://www.behance.net/ethaar', accent: '#80CCFF' },
      { id: 'mustqr', cat: 'branding', pdfPage: 7, titleAr: 'سوشال ميديا — مستقر (Mustqr)', titleEn: 'Mustqr — Social Media Design', descAr: 'تصميم شبكة منشورات متناسقة لـ "مستقر" مساحة العمل الإبداعية بروح عصرية.', descEn: 'Cohesive editorial Instagram grid crafted for Mustqr Creative Workspace.', tools: ['Photoshop', 'Illustrator'], url: 'https://www.behance.net/ethaar', accent: '#C00000' },
      { id: 'ssc', cat: 'branding', pdfPage: 8, titleAr: 'مركز خدمات الابتعاث — وزارة التعليم', titleEn: 'Scholarship Services Center — Infographic', descAr: 'تصميم إنفوجرافيك وهيدر رسمي لملتقى تأهيل المبتعثين لوزارة التعليم.', descEn: 'Official event infographic and social media header for the Ministry of Education.', tools: ['Illustrator', 'Photoshop'], url: 'https://www.behance.net/ethaar', accent: '#80CCFF' },
      { id: 'portraits', cat: 'art2d', pdfPage: 29, titleAr: 'رسم بورتريه رقمي واقعي', titleEn: 'Realistic Digital Portraits', descAr: 'سلسلة رسومات رقمية واقعية تبرز التحكم في الإضاءة والظلال وملامح الوجه.', descEn: 'Digital painting studies focused on realistic lighting, skin tones, and emotion.', tools: ['Photoshop'], url: 'https://www.artstation.com/ethar', accent: '#C00000' },
      { id: 'monshaat_ai', cat: 'ai', pdfPage: 33, titleAr: 'بوثات معارض منشآت — AI', titleEn: "Monsha'at AI Exhibition Booths", descAr: 'رسم الفكرة المعمارية يدوياً وإعادة إخراجها بالذكاء الاصطناعي وفق هوية هيئة منشآت.', descEn: "Hand-drawn booth concepts transformed into polished visuals aligned with Monsha'at branding.", tools: ['Procreate', 'Leonardo.ai', 'Photoshop'], url: 'https://www.behance.net/ethaar', accent: '#80CCFF' },
      { id: 'malicioustree', cat: 'ai', pdfPage: 34, titleAr: 'الشجرة الشريرة — Malicious Tree', titleEn: 'Malicious Tree — Sketch to 3D AI', descAr: 'تحويل سكتش يدوي مرسوم بالقلم إلى مجسم كرتوني ثلاثي الأبعاد حيوي بالذكاء الاصطناعي.', descEn: 'Stylized character tree taken from pencil sketch to polished 3D-styled AI illustration.', tools: ['Procreate', 'Leonardo.ai'], url: 'https://www.behance.net/ethaar', accent: '#80CCFF' }
    ];

    let projects = [...defaultProjectsData];
    let deletedProjectIds = new Set();
    let customProjectMeta = {};
    let activeFilter = 'all';

    // ==================== 6. BEFORE / AFTER DATA ====================
    const breakdownItems = {
      fajr: {
        title: 'FAJR — مقارنة الـ Topology والـ Clay مقابل الرندر النهائي',
        beforeLabel: 'BEFORE • WIREFRAME & CLAY',
        afterLabel: 'AFTER • FINAL RENDER',
        beforeImg: '',
        afterImg: '',
        pdfPage: 16
      },
      monshaat: {
        title: 'بوثات منشآت — السكتش المعماري اليدوي مقابل الإخراج بالذكاء الاصطناعي',
        beforeLabel: 'BEFORE • HAND SKETCH',
        afterLabel: 'AFTER • AI VISUALIZATION',
        beforeImg: '',
        afterImg: '',
        pdfPage: 33
      },
      tree: {
        title: 'Malicious Tree — الرسم اليدوي مقابل الإخراج 3D بالذكاء الاصطناعي',
        beforeLabel: 'BEFORE • PENCIL LINEART',
        afterLabel: 'AFTER • 3D AI RENDER',
        beforeImg: '',
        afterImg: '',
        pdfPage: 34
      }
    };
    let activeBdKey = 'fajr';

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
      if (rootObj.userData && rootObj.userData.exactQuadCount) {
        el.textContent = `QUADS: ${rootObj.userData.exactQuadCount} • TRIS: ${rootObj.userData.exactTriCount}`;
        return;
      }
      let tris = 0;
      rootObj.traverse((child) => {
        if (child.isMesh && child.geometry && !child.userData.isWfOverlay) {
          const g = child.geometry;
          const count = g.index ? g.index.count : (g.attributes.position ? g.attributes.position.count : 0);
          tris += Math.round(count / 3);
        }
      });
      const approxQuads = Math.max(1, Math.round(tris / 2));
      el.textContent = `QUADS: ~${approxQuads.toLocaleString()} • TRIS: ${tris.toLocaleString()}`;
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

      // High-precision path for the Real EZ OBJ Logo (Exact Quads & Tris topology in Brand Sky Blue #80CCFF)
      if (currentTargetObject.userData && currentTargetObject.userData.isRealEZLogo) {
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
        return;
      }

      // Generic path for any custom uploaded .GLB / .GLTF model
      const toRemove = [];
      currentTargetObject.traverse((child) => {
        if (child.userData && child.userData.isWfOverlay) toRemove.push(child);
      });
      toRemove.forEach((n) => n.parent && n.parent.remove(n));

      const clayMatQuads = new THREE.MeshStandardMaterial({ color: brandColor('#222222'), roughness: 0.7, metalness: 0.2, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
      const clayMatTris = new THREE.MeshStandardMaterial({ color: brandColor('#1A1A1D'), roughness: 0.85, metalness: 0.15, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
      const quadLineMat = new THREE.LineBasicMaterial({ color: brandColor('#80CCFF'), transparent: true, opacity: 0.94 });
      const triLineMat = new THREE.LineBasicMaterial({ color: brandColor('#80CCFF'), transparent: true, opacity: 0.88 });
      const hybridLineMat = new THREE.LineBasicMaterial({ color: brandColor('#80CCFF'), transparent: true, opacity: 0.52 });

      currentTargetObject.traverse((child) => {
        if (!child.isMesh || !child.geometry || child.userData.isWfOverlay) return;
        if (!child.userData.origMaterial) child.userData.origMaterial = child.material;

        if (mode === 'solid') {
          child.material = child.userData.origMaterial;
        } else if (mode === 'quads') {
          child.material = clayMatQuads;
          const edgesGeo = new THREE.EdgesGeometry(child.geometry, 12);
          const edges = new THREE.LineSegments(edgesGeo, quadLineMat);
          edges.userData.isWfOverlay = true;
          child.add(edges);
        } else if (mode === 'tris') {
          child.material = clayMatTris;
          const wfGeo = new THREE.WireframeGeometry(child.geometry);
          const wf = new THREE.LineSegments(wfGeo, triLineMat);
          wf.userData.isWfOverlay = true;
          child.add(wf);
        } else if (mode === 'hybrid') {
          child.material = child.userData.origMaterial;
          const wfGeo = new THREE.WireframeGeometry(child.geometry);
          const wf = new THREE.LineSegments(wfGeo, hybridLineMat);
          wf.userData.isWfOverlay = true;
          child.add(wf);
        }
      });
    }

    function setHeroModelObject(newObj, badgeLabel) {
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
      const targetSize = newObj.userData && newObj.userData.isRealEZLogo ? 1.92 : 2.02;
      const scale = targetSize / maxDim;

      newObj.scale.multiplyScalar(scale);
      newObj.position.sub(center.multiplyScalar(scale));

      heroModelPivot.add(newObj);
      currentTargetObject = newObj;
      computeGeometryStats(newObj);
      applyWireframeMode(currentWfMode);

      const badge = document.getElementById('hero3dBadgeText');
      if (badge && badgeLabel) badge.textContent = badgeLabel;
    }

    function loadGlbFromArrayBuffer(arrayBuffer, fileName) {
      if (typeof THREE === 'undefined' || !THREE.GLTFLoader) {
        showToast('تعذر تحميل محرك GLTFLoader — تأكدي من الاتصال بالإنترنت');
        return;
      }
      const loader = new THREE.GLTFLoader();
      loader.parse(arrayBuffer, '', (gltf) => {
        const model = gltf.scene || (gltf.scenes && gltf.scenes[0]);
        if (!model) { showToast('الملف لا يحتوي على مجسم 3D صالح'); return; }
        setHeroModelObject(model, `GLB • ${fileName.slice(0, 22)}`);
        document.getElementById('heroGlbResetBtn')?.classList.remove('hidden');
        showToast(`تم تحميل المجسم "${fileName}" بنجاح`);
      }, (err) => {
        console.error(err);
        showToast('تعذر قراءة ملف المجسم، تأكدي أنه بصيغة .GLB أو .GLTF صالحة');
      });
    }

    function handleGlbFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (ev) => {
        const buf = ev.target.result;
        loadGlbFromArrayBuffer(buf.slice(0), file.name);
        const b64Reader = new FileReader();
        b64Reader.onload = async () => {
          await saveAsset('heroGlbModel', { name: file.name, dataUrl: b64Reader.result });
        };
        b64Reader.readAsDataURL(file);
      };
      reader.readAsArrayBuffer(file);
    }

    function dataUrlToArrayBuffer(dataUrl) {
      const base64 = dataUrl.split(',')[1];
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return bytes.buffer;
    }

    function updateFrameVisibility() {
      const btn = document.getElementById('heroFrameToggle');
      if (!outerWireCube || !outerRingGroup || !btn) return;
      const configs = [
        { icon: SVG_ICONS.frameBoth, label: 'مكعب + حلقة' },
        { icon: SVG_ICONS.frameCube, label: 'مكعب ستروك' },
        { icon: SVG_ICONS.frameRing, label: 'حلقات مدارية' },
        { icon: SVG_ICONS.frameOff, label: 'بدون إطار' }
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
      heroCamera.position.set(0, 0.25, 5.3);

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

      // Pivot for Real EZ Logo (or Uploaded Custom GLB)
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
      setHeroModelObject(buildRealEZLogoFromOBJ(EZ_LOGO_OBJ_DATA), 'EZ 3D LOGO • AUTO-SPIN');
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
        heroCamera.position.z = Math.max(2.6, Math.min(9.5, heroCamera.position.z + e.deltaY * 0.003));
      }, { passive: false });

      // Responsive Resize
      window.addEventListener('resize', () => {
        if (!container || !heroRenderer || !heroCamera) return;
        const nw = container.clientWidth || 400;
        const nh = container.clientHeight || 400;
        heroCamera.aspect = nw / nh;
        heroCamera.updateProjectionMatrix();
        heroRenderer.setSize(nw, nh);
      });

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
        const isLight = document.documentElement.classList.contains('light-mode');
        const colorStr = isLight ? 'rgba(48, 152, 232, 1)' : 'rgba(128, 204, 255, 1)';
        ctx.fillStyle = colorStr;
        ctx.shadowColor = '#80CCFF';
        ctx.shadowBlur = isLight ? 3 : 6;

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.alpha -= s.decay;
          if (s.alpha <= 0.02) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = s.alpha * (isLight ? 0.85 : 0.78);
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

    // ==================== 9. GALLERY RENDERING, DRAG-AND-DROP REORDER & CLICK FULLSCREEN MODAL ====================
    function escapeHtml(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function applySavedProjectOrder(orderIds) {
      if (!Array.isArray(orderIds) || orderIds.length === 0) {
        projects = [...defaultProjectsData];
        return;
      }
      const byId = new Map(defaultProjectsData.map((p) => [p.id, p]));
      const ordered = [];
      orderIds.forEach((id) => {
        if (byId.has(id)) {
          ordered.push(byId.get(id));
          byId.delete(id);
        }
      });
      byId.forEach((p) => ordered.push(p));
      projects = ordered;
    }

    function saveCurrentProjectOrder() {
      const ids = projects.map((p) => p.id);
      localStorage.setItem('etharProjectOrder', JSON.stringify(ids));
    }

    window.moveProjectOrder = function(id, delta) {
      const idx = projects.findIndex((p) => p.id === id);
      if (idx < 0) return;
      const targetIdx = Math.max(0, Math.min(projects.length - 1, idx + delta));
      if (targetIdx === idx) return;
      const [moved] = projects.splice(idx, 1);
      projects.splice(targetIdx, 0, moved);
      saveCurrentProjectOrder();
      renderProjects();
    };

    let draggedProjectId = null;

    function renderProjects() {
      const grid = document.getElementById('projectsGrid');
      if (!grid) return;

      const visible = projects.filter((p) => !deletedProjectIds.has(p.id) && (activeFilter === 'all' || p.cat === activeFilter));
      grid.innerHTML = visible.map((p, idx) => {
        const meta = customProjectMeta[p.id] || {};
        const imgSrc = meta.imgData || assetMemoryCache[`proj_${p.id}`] || '';
        const title = currentLang === 'ar' ? p.titleAr : p.titleEn;
        const desc = currentLang === 'ar' ? p.descAr : p.descEn;
        const badge = p.isInteractiveGlb ? 'INTERACTIVE GLB' : (p.sketchfabId ? '3D 360°' : (p.isVideo ? 'VIDEO & GALLERY' : p.cat.toUpperCase()));

        return `
          <article data-project-id="${p.id}" ${reorderModeActive ? 'draggable="true"' : ''} class="project-card group relative glass-panel rounded-3xl overflow-hidden border ${reorderModeActive ? 'border-skybrand/55 cursor-grab active:cursor-grabbing' : 'border-white/10 hover:border-skybrand/60'} transition-all duration-300 flex flex-col">
            ${reorderModeActive ? `
              <div class="flex items-center justify-between px-3.5 py-2 bg-skybrand/15 border-b border-skybrand/35 text-xs">
                <div class="flex items-center gap-2 font-bold text-skybrand">
                  ${SVG_ICONS.dragHandle}
                  <span class="font-display">#${idx + 1}</span>
                  <span>اسحب للترتيب</span>
                </div>
                <div class="flex items-center gap-1">
                  <button onclick="event.stopPropagation(); moveProjectOrder('${p.id}', -1)" class="px-2 py-0.5 rounded-lg bg-black/50 hover:bg-skybrand/30 text-white font-bold cursor-pointer keep-white-text" title="تقديم للأول">▲</button>
                  <button onclick="event.stopPropagation(); moveProjectOrder('${p.id}', 1)" class="px-2 py-0.5 rounded-lg bg-black/50 hover:bg-skybrand/30 text-white font-bold cursor-pointer keep-white-text" title="تأخير">▼</button>
                </div>
              </div>
            ` : ''}

            <div class="relative aspect-[16/11] bg-[#141418] overflow-hidden ${reorderModeActive ? '' : 'cursor-pointer'}" ${reorderModeActive ? '' : `onclick="openProjectModal('${p.id}')"`}>
              ${imgSrc
                ? `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(title)}" class="w-full h-full object-cover ${reorderModeActive ? 'pointer-events-none' : 'group-hover:scale-105'} transition-transform duration-500" />`
                : `<div class="w-full h-full flex flex-col items-center justify-center p-6 text-center relative" style="background: radial-gradient(circle at 80% 20%, ${p.accent}28, #141418 70%);">
                    <span class="font-display text-[11px] tracking-widest uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 mb-3">${badge}</span>
                    <div class="text-white font-black text-lg leading-snug keep-white-text">${escapeHtml(title)}</div>
                    <span class="text-[11px] text-zinc-400 mt-2">ارفعي ملف PDF بالأعلى أو صورة للعمل</span>
                   </div>`
              }
              <span class="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/75 border border-white/15 text-[10px] font-display font-bold text-white keep-white-text">${badge}</span>

              ${deleteModeActive ? `
                <div class="absolute inset-0 bg-black/75 flex flex-col items-center justify-center gap-2 p-4 z-20" onclick="event.stopPropagation()">
                  <label class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl btn-red-outline bg-black/80 text-white text-xs font-bold cursor-pointer keep-white-text">
                    ${SVG_ICONS.image}
                    <span>تغيير الصورة</span>
                    <input type="file" accept="image/*" class="hidden" onchange="uploadProjectImage('${p.id}', this.files[0])" />
                  </label>
                  <button onclick="deleteProject('${p.id}')" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600/90 hover:bg-red-600 text-white text-xs font-bold cursor-pointer">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                    <span>حذف العمل</span>
                  </button>
                </div>` : ''}
            </div>

            <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <h3 class="text-lg font-bold text-white group-hover:text-skybrand transition-colors ${reorderModeActive ? '' : 'cursor-pointer'}" ${reorderModeActive ? '' : `onclick="openProjectModal('${p.id}')"`}>${escapeHtml(title)}</h3>
                <p class="text-xs text-zinc-400 leading-relaxed line-clamp-2">${escapeHtml(desc)}</p>
              </div>
              <div class="flex items-center justify-between pt-3 border-t border-white/10">
                <div class="flex flex-wrap gap-1.5">
                  ${p.tools.slice(0, 3).map(t => `<span class="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-zinc-300">${escapeHtml(t)}</span>`).join('')}
                </div>
                <button onclick="openProjectModal('${p.id}')" class="text-xs font-bold text-crimson hover:text-skybrand transition-colors cursor-pointer shrink-0">
                  ${p.sketchfabId ? 'حرّك 3D ←' : 'عرض كامل ←'}
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      // Attach HTML5 Drag & Drop Reorder Events when Reorder Mode is Active
      if (reorderModeActive) {
        grid.querySelectorAll('.project-card').forEach((card) => {
          card.addEventListener('dragstart', (e) => {
            draggedProjectId = card.dataset.projectId;
            card.classList.add('reorder-dragging');
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', draggedProjectId);
          });
          card.addEventListener('dragend', () => {
            card.classList.remove('reorder-dragging');
            grid.querySelectorAll('.project-card').forEach((c) => c.classList.remove('reorder-drag-over'));
            draggedProjectId = null;
          });
          card.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            if (card.dataset.projectId !== draggedProjectId) {
              card.classList.add('reorder-drag-over');
            }
          });
          card.addEventListener('dragleave', () => {
            card.classList.remove('reorder-drag-over');
          });
          card.addEventListener('drop', (e) => {
            e.preventDefault();
            card.classList.remove('reorder-drag-over');
            const targetId = card.dataset.projectId;
            if (!draggedProjectId || draggedProjectId === targetId) return;
            const fromIdx = projects.findIndex((p) => p.id === draggedProjectId);
            const toIdx = projects.findIndex((p) => p.id === targetId);
            if (fromIdx < 0 || toIdx < 0) return;
            const [moved] = projects.splice(fromIdx, 1);
            projects.splice(toIdx, 0, moved);
            saveCurrentProjectOrder();
            renderProjects();
            showToast('تم تحديث ترتيب الأعمال وحفظه');
          });
        });
      }

      // Update Restore Deleted Counter
      const restoreBtn = document.getElementById('restoreDeletedBtn');
      const countSpan = document.getElementById('deletedCountSpan');
      if (restoreBtn && countSpan) {
        countSpan.textContent = deletedProjectIds.size;
        restoreBtn.classList.toggle('hidden', deletedProjectIds.size === 0);
      }
    }

    window.deleteProject = function(id) {
      deletedProjectIds.add(id);
      localStorage.setItem('etharDeletedProjects', JSON.stringify([...deletedProjectIds]));
      renderProjects();
      showToast('تم إخفاء العمل — يمكنك استعادته بأي وقت من زر الاستعادة');
    };

    window.uploadProjectImage = function(id, file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (e) => {
        await saveAsset(`proj_${id}`, e.target.result);
        renderProjects();
        showToast('تم تحديث صورة العمل وحفظها');
      };
      reader.readAsDataURL(file);
    };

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
      if (url.endsWith('.mp4') || url.endsWith('.webm')) {
        return `<video class="w-full aspect-video bg-black" controls src="${escapeHtml(url)}"></video>`;
      }
      return '';
    }

    window.openProjectModal = function(id) {
      const p = projects.find(x => x.id === id);
      if (!p) return;
      const meta = customProjectMeta[id] || {};
      const imgSrc = meta.imgData || assetMemoryCache[`proj_${id}`] || '';
      const finalUrl = meta.url || p.url;

      document.getElementById('pmCategory').textContent = p.cat.toUpperCase();
      document.getElementById('pmTitle').textContent = currentLang === 'ar' ? p.titleAr : p.titleEn;
      document.getElementById('pmDesc').textContent = currentLang === 'ar' ? p.descAr : p.descEn;
      document.getElementById('pmExternalLink').href = finalUrl;
      document.getElementById('pmTools').innerHTML = p.tools.map(t => `<span class="px-3 py-1 rounded-xl bg-white/10 text-xs font-semibold text-zinc-200 keep-white-text">${escapeHtml(t)}</span>`).join('');

      const mediaBox = document.getElementById('pmMedia');
      if (p.sketchfabId) {
        mediaBox.innerHTML = `<iframe class="w-full h-[60vh] sm:h-[68vh] border-0" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen src="https://sketchfab.com/models/${p.sketchfabId}/embed?autospin=0.25&ui_theme=dark&dnt=1"></iframe>`;
      } else if (p.isInteractiveGlb) {
        mediaBox.innerHTML = `
          <div class="p-6 sm:p-8 text-center space-y-4 bg-[#141418]">
            <div class="w-14 h-14 mx-auto rounded-2xl bg-skybrand/15 border border-skybrand/40 flex items-center justify-center">
              <svg class="w-7 h-7 icon-sky" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
            </div>
            <div class="space-y-1.5">
              <h4 class="text-white font-bold text-lg keep-white-text">عارض بوث OCTANORM 2×2m التفاعلي (.GLB)</h4>
              <p class="text-xs text-zinc-300 max-w-md mx-auto keep-white-text">ارفعي ملف الـ <span class="font-display text-skybrand">.GLB</span> الأصلي من جهازك ليظهر ويدور بزاوية 360° مباشرة في منصة العرض ثلاثية الأبعاد أعلى الصفحة مع حفظه تلقائياً.</p>
            </div>
            <label class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-crimson hover:bg-crimsonGlow text-white text-xs sm:text-sm font-bold cursor-pointer transition-all shadow-lg">
              <span>اختيار ورفع ملف .GLB للمجسم</span>
              <input type="file" accept=".glb,.gltf" class="hidden" onchange="if(this.files[0]){ handleGlbFile(this.files[0]); document.getElementById('projectModal').classList.add('hidden'); window.scrollTo({top:0, behavior:'smooth'}); }" />
            </label>
          </div>
        `;
      } else if (meta.videoUrl && buildVideoEmbedHtml(meta.videoUrl)) {
        mediaBox.innerHTML = buildVideoEmbedHtml(meta.videoUrl);
      } else if (imgSrc) {
        mediaBox.innerHTML = `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(p.titleAr)}" class="w-full max-h-[72vh] object-contain mx-auto" />`;
      } else {
        mediaBox.innerHTML = `<div class="p-14 text-center text-sm text-zinc-400">اضغطي على "مشاهدة العمل الأصلي" بالأسفل أو ارفعي صورة العمل من ملف الـ PDF.</div>`;
      }

      document.getElementById('projectModal').classList.remove('hidden');
    };

    // ==================== 10. BEFORE / AFTER SLIDER & EDITOR ====================
    function renderBreakdown() {
      const item = breakdownItems[activeBdKey];
      if (!item) return;

      const beforeSrc = item.beforeImg || assetMemoryCache[`bd_${activeBdKey}_before`] || '';
      const afterSrc = item.afterImg || assetMemoryCache[`bd_${activeBdKey}_after`] || assetMemoryCache[`proj_${activeBdKey === 'tree' ? 'malicioustree' : (activeBdKey === 'monshaat' ? 'monshaat_ai' : 'fajr')}`] || '';

      const beforeBadge = document.getElementById('bdBeforeBadge');
      const afterBadge = document.getElementById('bdAfterBadge');
      const captionEl = document.getElementById('bdCaption');
      if (beforeBadge) beforeBadge.textContent = item.beforeLabel;
      if (afterBadge) afterBadge.textContent = item.afterLabel;
      if (captionEl) captionEl.textContent = item.title;

      const beforeLayer = document.getElementById('bdBeforeLayer');
      const afterLayer = document.getElementById('bdAfterLayer');
      if (!beforeLayer || !afterLayer) return;

      beforeLayer.innerHTML = beforeSrc
        ? `<img src="${escapeHtml(beforeSrc)}" class="w-full h-full object-cover" alt="Before" />`
        : `<div class="w-full h-full flex flex-col items-center justify-center bg-[#15151C] text-zinc-400 text-sm p-6 text-center">
            ${SVG_ICONS.gridPlaceholder}
            <div class="font-bold text-white keep-white-text">${escapeHtml(item.beforeLabel)}</div>
            <div class="text-xs mt-1">اضغطي "تعديل صور قبل وبعد" لرفع صورة مرحلة البناء</div>
           </div>`;

      afterLayer.innerHTML = afterSrc
        ? `<img src="${escapeHtml(afterSrc)}" class="w-full h-full object-cover" alt="After" />`
        : `<div class="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#231015] to-[#0D0D12] text-zinc-300 text-sm p-6 text-center">
            ${SVG_ICONS.sparkPlaceholder}
            <div class="font-bold text-white keep-white-text">${escapeHtml(item.afterLabel)}</div>
            <div class="text-xs mt-1">اضغطي "تعديل صور قبل وبعد" أو ارفعي ملف الـ PDF</div>
           </div>`;

      const edName = document.getElementById('bdEditorName');
      const bLblInp = document.getElementById('bdBeforeLabelInput');
      const aLblInp = document.getElementById('bdAfterLabelInput');
      const tInp = document.getElementById('bdTitleInput');
      const bUrlInp = document.getElementById('bdBeforeUrlInput');
      const aUrlInp = document.getElementById('bdAfterUrlInput');
      if (edName) edName.textContent = activeBdKey.toUpperCase();
      if (bLblInp) bLblInp.value = item.beforeLabel;
      if (aLblInp) aLblInp.value = item.afterLabel;
      if (tInp) tInp.value = item.title;
      if (bUrlInp) bUrlInp.value = item.beforeImg && item.beforeImg.startsWith('http') ? item.beforeImg : '';
      if (aUrlInp) aUrlInp.value = item.afterImg && item.afterImg.startsWith('http') ? item.afterImg : '';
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

    // ==================== 11. PDF HD ARTWORK EXTRACTOR ====================
    async function extractArtworksFromPdf(file) {
      if (!file || typeof pdfjsLib === 'undefined') {
        showToast('تعذر تحميل مكتبة PDF.js');
        return;
      }
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      const box = document.getElementById('pdfProgressBox');
      const bar = document.getElementById('pdfProgressBar');
      const pctTxt = document.getElementById('pdfPercentText');
      const stTxt = document.getElementById('pdfStatusText');
      box.classList.remove('hidden');

      try {
        const buf = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
        const pageMap = {};
        projects.forEach(p => { if (p.pdfPage) (pageMap[p.pdfPage] = pageMap[p.pdfPage] || []).push(p); });

        const uniquePages = Object.keys(pageMap).map(Number);
        let done = 0;

        for (const pageNum of uniquePages) {
          if (pageNum > pdf.numPages) continue;
          const page = await pdf.getPage(pageNum);
          const viewport = page.getViewport({ scale: 1.8 });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
          const imgData = canvas.toDataURL('image/jpeg', 0.88);

          // Also read clickable links (CLICK HERE) on the PDF page
          let foundUrl = '';
          try {
            const annots = await page.getAnnotations();
            const link = annots.find((a) => a.url && !a.url.includes('mailto:'));
            if (link) foundUrl = link.url;
          } catch (e) {}

          for (const proj of pageMap[pageNum]) {
            await saveAsset(`proj_${proj.id}`, imgData);
            if (foundUrl) {
              customProjectMeta[proj.id] = { ...(customProjectMeta[proj.id] || {}), url: foundUrl };
            }
          }

          done++;
          const pct = Math.round((done / uniquePages.length) * 100);
          bar.style.width = `${pct}%`;
          pctTxt.textContent = `${pct}%`;
          stTxt.textContent = `تم استخراج صفحة ${pageNum} بجودة HD...`;
        }

        localStorage.setItem('etharCustomProjectMeta', JSON.stringify(customProjectMeta));
        renderProjects();
        renderBreakdown();
        showToast('تم استخراج جميع صور أعمالك الحقيقية من الـ PDF وحفظها بنجاح');
      } catch (err) {
        console.error('PDF Extraction Error:', err);
        showToast('حدث خطأ أثناء قراءة ملف الـ PDF');
      } finally {
        setTimeout(() => box.classList.add('hidden'), 1400);
      }
    }

    // ==================== 12. FULL INLINE TEXT & COLOR EDITING + TYPOGRAPHY + THEME ====================
    /**
     * Minimalist EZ Logo-Only Intro Reveal (Shows ONLY on Initial Load / Page Refresh).
     * Draws exact EZ vector paths -> fills with brand colors -> fades smoothly out.
     */
    let introFinishTimer = null;
    let introHideTimer = null;

    function dismissIntroReveal(immediate = false) {
      const overlay = document.getElementById('introRevealOverlay');
      if (!overlay) return;
      clearTimeout(introFinishTimer);
      clearTimeout(introHideTimer);
      if (immediate) {
        overlay.classList.add('intro-hidden');
        overlay.classList.remove('is-playing', 'intro-exit');
        return;
      }
      overlay.classList.add('intro-exit');
      introHideTimer = setTimeout(() => {
        overlay.classList.add('intro-hidden');
        overlay.classList.remove('is-playing', 'intro-exit');
      }, 400);
    }

    /**
     * Medium-Weight Hero Name with Moving Thin Outer Stroke Only (Zero Inner Intersections)
     * Syncs text & exact SVG viewBox and animates only the thin sky-blue outer stroke continuously.
     */
    let heroNameBounds = { x: 0, y: 0, w: 600, h: 96 };
    let heroNameMeasureRaf = null;
    let heroNameStrokeRaf = null;
    let heroNameVisible = true;

    function updateHeroStrokeThemeColors() {
      const isLight = document.documentElement.classList.contains('light-mode');
      const baseStroke = isLight ? '#2B90D9' : '#80CCFF';
      const peakStroke = isLight ? '#6EC3FF' : '#E0F4FF';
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

      const fillFirst = fillText.querySelector('.svg-hero-first');
      const fillLast = fillText.querySelector('.svg-hero-last');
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

    function applyLanguage(lang) {
      currentLang = lang;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      const langBtn = document.getElementById('langToggleBtn');
      if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        const text = i18nDict[lang] && i18nDict[lang][key];
        if (text !== undefined) el.textContent = text;
      });
      syncHeroNameSvg();
      renderProjects();
    }

    function applyTypography(letterSp, wordSp, lineH) {
      document.documentElement.style.setProperty('--custom-letter-spacing', `${letterSp}px`);
      document.documentElement.style.setProperty('--custom-word-spacing', `${wordSp}px`);
      document.documentElement.style.setProperty('--custom-line-height', `${lineH}`);
      const isCustom = Number(letterSp) !== 0 || Number(wordSp) !== 0 || Number(lineH) !== 1.65;
      document.body.classList.toggle('custom-typo-active', isCustom);

      const vLs = document.getElementById('valLetterSpacing');
      const vWs = document.getElementById('valWordSpacing');
      const vLh = document.getElementById('valLineHeight');
      if (vLs) vLs.textContent = `${letterSp}px`;
      if (vWs) vWs.textContent = `${wordSp}px`;
      if (vLh) vLh.textContent = `${lineH}`;

      const rLs = document.getElementById('rangeLetterSpacing');
      const rWs = document.getElementById('rangeWordSpacing');
      const rLh = document.getElementById('rangeLineHeight');
      if (rLs) rLs.value = letterSp;
      if (rWs) rWs.value = wordSp;
      if (rLh) rLh.value = lineH;

      localStorage.setItem('etharTypography', JSON.stringify({ letterSp, wordSp, lineH }));
    }

    function applyTheme(mode) {
      const isLight = mode === 'light';
      document.documentElement.classList.toggle('light-mode', isLight);
      const iconEl = document.getElementById('themeToggleIcon');
      if (iconEl) iconEl.innerHTML = isLight ? SVG_ICONS.moon : SVG_ICONS.sun;
      updateHeroStrokeThemeColors();
      localStorage.setItem('etharThemeMode', mode);
    }

    // ==================== 13. STANDALONE EXPORT & ONLINE HR PUBLISHING ====================
    /**
     * Builds the complete self-contained HTML string with all embedded images,
     * 3D model, text edits, colors, lighting, and custom project order.
     */
    async function buildExportHtmlString(cleanForClients) {
      if (reorderModeActive) toggleReorderMode(false);

      const stylesheet = document.querySelector('link[data-export-inline="styles"], style[data-export-inline="styles"]');
      const applicationScript = document.querySelector('script[data-export-inline="app"]');
      if (!stylesheet || !applicationScript) {
        throw new Error('The export stylesheet or application script could not be found.');
      }

      const readResource = async (element, attribute, label) => {
        const url = element.getAttribute(attribute);
        if (!url) return element.textContent;

        const response = await fetch(new URL(url, document.baseURI));
        if (!response.ok) throw new Error(`Failed to load ${label}: ${response.status}`);
        return response.text();
      };
      const [styleText, scriptText] = await Promise.all([
        readResource(stylesheet, 'href', 'stylesheet'),
        readResource(applicationScript, 'src', 'application script')
      ]);

      const allAssets = { ...(await loadAllAssets()), ...assetMemoryCache };
      const statePayload = {
        lang: currentLang,
        theme: document.documentElement.classList.contains('light-mode') ? 'light' : 'dark',
        typography: safeJsonParse(localStorage.getItem('etharTypography'), { letterSp: 0, wordSp: 0, lineH: 1.65 }),
        projectOrder: projects.map((p) => p.id),
        heroLighting: heroLightingState,
        deletedProjectIds: [...deletedProjectIds],
        customProjectMeta,
        breakdownItems,
        reelUrl: localStorage.getItem('etharReelUrl') || '',
        cleanForClients: !!cleanForClients,
        assets: allAssets
      };

      const clone = document.documentElement.cloneNode(true);
      clone.querySelector('#introRevealOverlay')?.classList.remove('intro-hidden', 'intro-exit', 'is-playing');
      clone.querySelector('#typoPanel')?.classList.add('hidden');
      clone.querySelector('#projectModal')?.classList.add('hidden');
      clone.querySelector('#manageModal')?.classList.add('hidden');
      clone.querySelector('#publishOnlineModal')?.classList.add('hidden');
      clone.querySelector('#showreelModal')?.classList.add('hidden');
      clone.querySelector('#softwareLogosMarqueeTrack')?.removeAttribute('style');
      clone.querySelector('#heroLightPanel')?.classList.add('hidden');
      clone.querySelector('#reorderHelperBanner')?.classList.add('hidden');
      if (cleanForClients) clone.querySelector('body')?.classList.add('client-view-mode');
      else clone.querySelector('body')?.classList.remove('client-view-mode');

      const clonedStylesheet = clone.querySelector('link[data-export-inline="styles"], style[data-export-inline="styles"]');
      const inlineStylesheet = document.createElement('style');
      inlineStylesheet.dataset.exportInline = 'styles';
      inlineStylesheet.textContent = styleText;
      clonedStylesheet.replaceWith(inlineStylesheet);

      const clonedApplicationScript = clone.querySelector('script[data-export-inline="app"]');
      const inlineApplicationScript = document.createElement('script');
      inlineApplicationScript.dataset.exportInline = 'app';
      inlineApplicationScript.textContent = scriptText;
      clonedApplicationScript.replaceWith(inlineApplicationScript);

      // Embed the site icons so the single-file export keeps them
      await Promise.all([...clone.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]')].map(async (link) => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('data:')) return;
        try {
          const response = await fetch(new URL(href, document.baseURI));
          if (!response.ok) return;
          const blob = await response.blob();
          link.setAttribute('href', await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          }));
        } catch (error) {
          console.warn('Could not embed site icon:', href, error);
        }
      }));

      const stateTag = clone.querySelector('#embeddedStateScript');
      if (stateTag) stateTag.textContent = JSON.stringify(statePayload);

      return '<!DOCTYPE html>\n' + clone.outerHTML;
    }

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

    function copyTextAndNotify(text, successMessage) {
      copyTextToClipboard(text).then(
        () => showToast(successMessage),
        (error) => {
          console.error('Clipboard copy failed:', error);
          showToast('تعذر نسخ النص إلى الحافظة');
        }
      );
    }

    /**
     * Pure-JS standards-compliant ZIP archive builder (STORE mode) containing a single file (index.html)
     * so the site can be uploaded directly to Netlify API or dragged into Tiiny.host.
     */
    function createSingleFileZipBlob(filename, contentStr) {
      const encoder = new TextEncoder();
      const nameBytes = encoder.encode(filename);
      const dataBytes = encoder.encode(contentStr);

      // Compute standard IEEE 802.3 CRC32
      let crc = 0xFFFFFFFF;
      for (let i = 0; i < dataBytes.length; i++) {
        crc ^= dataBytes[i];
        for (let j = 0; j < 8; j++) {
          crc = (crc >>> 1) ^ (0xEDB88320 & -(crc & 1));
        }
      }
      crc = (crc ^ 0xFFFFFFFF) >>> 0;

      const localHeaderSize = 30 + nameBytes.length;
      const cdHeaderSize = 46 + nameBytes.length;
      const eocdSize = 22;
      const totalSize = localHeaderSize + dataBytes.length + cdHeaderSize + eocdSize;

      const buf = new ArrayBuffer(totalSize);
      const view = new DataView(buf);
      const out = new Uint8Array(buf);

      // 1) Local File Header
      view.setUint32(0, 0x04034b50, true);
      view.setUint16(4, 20, true);
      view.setUint16(6, 0x0800, true);
      view.setUint16(8, 0, true);
      view.setUint16(10, 0, true);
      view.setUint16(12, 0, true);
      view.setUint32(14, crc, true);
      view.setUint32(18, dataBytes.length, true);
      view.setUint32(22, dataBytes.length, true);
      view.setUint16(26, nameBytes.length, true);
      view.setUint16(28, 0, true);
      out.set(nameBytes, 30);

      // 2) File Data
      out.set(dataBytes, localHeaderSize);

      // 3) Central Directory File Header
      const cdOffset = localHeaderSize + dataBytes.length;
      view.setUint32(cdOffset + 0, 0x02014b50, true);
      view.setUint16(cdOffset + 4, 20, true);
      view.setUint16(cdOffset + 6, 20, true);
      view.setUint16(cdOffset + 8, 0x0800, true);
      view.setUint16(cdOffset + 10, 0, true);
      view.setUint16(cdOffset + 12, 0, true);
      view.setUint16(cdOffset + 14, 0, true);
      view.setUint32(cdOffset + 16, crc, true);
      view.setUint32(cdOffset + 20, dataBytes.length, true);
      view.setUint32(cdOffset + 24, dataBytes.length, true);
      view.setUint16(cdOffset + 28, nameBytes.length, true);
      view.setUint16(cdOffset + 30, 0, true);
      view.setUint16(cdOffset + 32, 0, true);
      view.setUint16(cdOffset + 34, 0, true);
      view.setUint16(cdOffset + 36, 0, true);
      view.setUint32(cdOffset + 38, 0, true);
      view.setUint32(cdOffset + 42, 0, true);
      out.set(nameBytes, cdOffset + 46);

      // 4) End of Central Directory Record
      const eocdOffset = cdOffset + cdHeaderSize;
      view.setUint32(eocdOffset + 0, 0x06054b50, true);
      view.setUint16(eocdOffset + 4, 0, true);
      view.setUint16(eocdOffset + 6, 0, true);
      view.setUint16(eocdOffset + 8, 1, true);
      view.setUint16(eocdOffset + 10, 1, true);
      view.setUint32(eocdOffset + 12, cdHeaderSize, true);
      view.setUint32(eocdOffset + 16, cdOffset, true);
      view.setUint16(eocdOffset + 20, 0, true);

      return new Blob([buf], { type: 'application/zip' });
    }

    async function exportSiteHtml(cleanForClients, customFilename) {
      showToast('جاري تجهيز ملف الموقع بجميع صورك ومجسمك وتعديلاتك...');
      const finalHtml = await buildExportHtmlString(cleanForClients);
      const blob = new Blob([finalHtml], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = customFilename || (cleanForClients ? 'index.html' : 'ethar-portfolio-editable.html');
      a.click();
      URL.revokeObjectURL(a.href);
      showToast(cleanForClients ? 'تم تجهيز ملف index.html النظيف للـ HR بنجاح' : 'تم تحميل النسخة القابلة للتعديل خارج المحادثة');
    }

    async function downloadHrZipPackage() {
      showToast('جاري بناء حزمة النشر الجاهزة (ZIP)...');
      const finalHtml = await buildExportHtmlString(true);
      const zipBlob = createSingleFileZipBlob('index.html', finalHtml);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(zipBlob);
      a.download = 'ethar-alzahrani-portfolio-hr.zip';
      a.click();
      URL.revokeObjectURL(a.href);
      showToast('تم تحميل حزمة ZIP الجاهزة — اسحبيها إلى Tiiny.host للحصول على رابط فوري');
    }

    async function previewCleanHrVersion() {
      const finalHtml = await buildExportHtmlString(true);
      const blob = new Blob([finalHtml], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank', 'noopener,noreferrer');
    }

    async function publishDirectToNetlifyOnline() {
      const tokenInput = document.getElementById('netlifyTokenInput');
      const siteIdInput = document.getElementById('netlifySiteIdInput');
      const btnText = document.getElementById('directPublishBtnText');
      const resultBox = document.getElementById('publishedUrlResultBox');
      const urlInput = document.getElementById('publishedLiveUrlInput');
      const openLink = document.getElementById('openPublishedUrlLink');

      const token = (tokenInput?.value || '').trim();
      const existingSiteId = (siteIdInput?.value || '').trim();

      if (!token) {
        showToast('يرجى لصق Netlify Token أولاً، أو استخدام خيار النشر السريع بالأسفل');
        tokenInput?.focus();
        return;
      }

      localStorage.setItem('etharNetlifyToken', token);
      if (btnText) btnText.textContent = 'جاري الرفع والنشر أونلاين...';

      try {
        const finalHtml = await buildExportHtmlString(true);
        const zipBlob = createSingleFileZipBlob('index.html', finalHtml);

        const endpoint = existingSiteId
          ? `https://api.netlify.com/api/v1/sites/${encodeURIComponent(existingSiteId)}/deploys`
          : 'https://api.netlify.com/api/v1/sites';

        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/zip'
          },
          body: zipBlob
        });

        if (!res.ok) {
          const errText = await res.text().catch(() => '');
          throw new Error(`HTTP ${res.status} ${errText.slice(0, 80)}`);
        }

        const data = await res.json();
        const liveUrl = data.ssl_url || data.deploy_ssl_url || data.url || '';
        const newSiteId = data.site_id || data.id || existingSiteId;

        if (newSiteId && siteIdInput) {
          siteIdInput.value = newSiteId;
          localStorage.setItem('etharNetlifySiteId', newSiteId);
        }

        if (liveUrl) {
          localStorage.setItem('etharPublishedLiveUrl', liveUrl);
          if (urlInput) urlInput.value = liveUrl;
          if (openLink) openLink.href = liveUrl;
          resultBox?.classList.remove('hidden');
          showToast('تم نشر موقعك أونلاين بنجاح! انسخي الرابط وأرسليه للـ HR');
        } else {
          showToast('تم الرفع بنجاح — افتحي لوحة Netlify لنسخ الرابط');
        }
      } catch (err) {
        console.error('Direct Publish Error:', err);
        showToast('تعذر النشر المباشر من المتصفح — استخدمي زر (تحميل حزمة ZIP) ثم ارفعيها على Tiiny.host خلال 10 ثوانٍ');
      } finally {
        if (btnText) btnText.textContent = 'نشر مباشر على الإنترنت الآن';
      }
    }

    // ==================== 15. MANAGE MODAL RENDERER ====================
    function renderManageModal() {
      const wrap = document.getElementById('manageList');
      if (!wrap) return;
      wrap.innerHTML = projects.map((p) => {
        const meta = customProjectMeta[p.id] || {};
        const isDel = deletedProjectIds.has(p.id);
        return `
          <div class="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-bold text-sm text-white">${escapeHtml(p.titleAr)} ${isDel ? '<span class="text-red-400 text-xs">(محذوف)</span>' : ''}</span>
              <div class="flex items-center gap-2">
                <label class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg btn-red-outline text-white text-[11px] font-bold cursor-pointer">
                  ${SVG_ICONS.image}
                  <span>رفع صورة</span>
                  <input type="file" accept="image/*" class="hidden" onchange="uploadProjectImage('${p.id}', this.files[0])" />
                </label>
                <button onclick="toggleDeleteInManage('${p.id}')" class="px-2.5 py-1 rounded-lg ${isDel ? 'bg-emerald-600' : 'bg-red-600'} text-white text-[11px] font-bold cursor-pointer">
                  ${isDel ? 'استعادة' : 'حذف'}
                </button>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input type="text" value="${escapeHtml(meta.url || p.url)}" placeholder="رابط المشروع (Behance / ArtStation)..." class="px-3 py-2 rounded-lg bg-black/40 border border-white/15 text-xs text-white" onchange="updateMetaField('${p.id}', 'url', this.value)" />
              <input type="text" value="${escapeHtml(meta.videoUrl || '')}" placeholder="رابط فيديو اختياري (YouTube / Vimeo / MP4)..." class="px-3 py-2 rounded-lg bg-black/40 border border-white/15 text-xs text-white" onchange="updateMetaField('${p.id}', 'videoUrl', this.value)" />
            </div>
          </div>
        `;
      }).join('');
    }

    window.toggleDeleteInManage = function(id) {
      if (deletedProjectIds.has(id)) deletedProjectIds.delete(id);
      else deletedProjectIds.add(id);
      localStorage.setItem('etharDeletedProjects', JSON.stringify([...deletedProjectIds]));
      renderManageModal();
      renderProjects();
    };

    window.updateMetaField = function(id, field, val) {
      customProjectMeta[id] = { ...(customProjectMeta[id] || {}), [field]: val.trim() };
      localStorage.setItem('etharCustomProjectMeta', JSON.stringify(customProjectMeta));
      showToast('تم حفظ الرابط بنجاح');
    };

    // ==================== 16. SKETCHFAB THUMBS & REORDER TOGGLE ====================
    async function fetchSketchfabThumbs() {
      for (const p of projects) {
        if (!p.sketchfabId || assetMemoryCache[`proj_${p.id}`]) continue;
        try {
          const res = await fetch(`https://sketchfab.com/oembed?url=https://sketchfab.com/models/${p.sketchfabId}`);
          if (res.ok) {
            const data = await res.json();
            if (data.thumbnail_url) {
              assetMemoryCache[`proj_${p.id}`] = data.thumbnail_url;
              renderProjects();
            }
          }
        } catch (e) {}
      }
    }

    function toggleReorderMode(enable) {
      reorderModeActive = enable;
      if (enable && deleteModeActive) {
        deleteModeActive = false;
        const delBtn = document.getElementById('toggleDeleteModeBtn');
        delBtn?.classList.remove('border-crimson', 'bg-crimson/20');
      }
      if (enable && activeFilter !== 'all') {
        activeFilter = 'all';
        document.querySelectorAll('.filter-btn').forEach((b) => {
          const act = b.dataset.filter === 'all';
          b.classList.toggle('bg-crimson', act);
          b.classList.toggle('text-white', act);
          b.classList.toggle('bg-white/5', !act);
          b.classList.toggle('text-zinc-300', !act);
        });
      }
      document.getElementById('reorderHelperBanner')?.classList.toggle('hidden', !enable);
      document.getElementById('resetOrderBtn')?.classList.toggle('hidden', !enable);
      document.getElementById('toggleReorderModeBtn')?.classList.toggle('bg-skybrand/25', enable);
      renderProjects();
    }

    // ==================== 17. INITIALIZATION ON WINDOW LOAD ====================
    window.onload = async function() {
      try {
        // Hydrate from embedded state (if opened from exported HTML)
        const embeddedRaw = document.getElementById('embeddedStateScript')?.textContent?.trim();
        const embedded = embeddedRaw && embeddedRaw !== '{}' ? safeJsonParse(embeddedRaw, {}) : {};
        if (embedded.cleanForClients) {
          document.body.classList.add('client-view-mode');
        }

        // Load saved local state + IndexedDB assets
        const dbAssets = await loadAllAssets();
        assetMemoryCache = { ...(embedded.assets || {}), ...dbAssets };

        // Text editing was removed: clear any old saved text edits so they never override the page
        localStorage.removeItem('etharCustomTexts');
        localStorage.removeItem('etharCustomTextColors');
        deletedProjectIds = new Set(safeJsonParse(localStorage.getItem('etharDeletedProjects'), null) || embedded.deletedProjectIds || []);
        customProjectMeta = safeJsonParse(localStorage.getItem('etharCustomProjectMeta'), null) || embedded.customProjectMeta || {};

        const savedOrder = safeJsonParse(localStorage.getItem('etharProjectOrder'), null) || embedded.projectOrder || null;
        applySavedProjectOrder(savedOrder);

        const savedLight = safeJsonParse(localStorage.getItem('etharHeroLighting'), null) || embedded.heroLighting || null;
        if (savedLight) heroLightingState = { ...heroLightingState, ...savedLight };

        if (embedded.breakdownItems) Object.assign(breakdownItems, embedded.breakdownItems);
        const savedBd = safeJsonParse(localStorage.getItem('etharBreakdownMeta'), null);
        if (savedBd) Object.keys(savedBd).forEach(k => { if (breakdownItems[k]) Object.assign(breakdownItems[k], savedBd[k]); });

        // Theme & Typography
        applyTheme(localStorage.getItem('etharThemeMode') || embedded.theme || 'dark');
        const typo = safeJsonParse(localStorage.getItem('etharTypography'), null) || embedded.typography || { letterSp: 0, wordSp: 0, lineH: 1.65 };
        applyTypography(typo.letterSp, typo.wordSp, typo.lineH);

        // Apply language & render sections
        applyLanguage(embedded.lang || 'ar');

        // Intro Logo Animation Disabled per user request
        dismissIntroReveal(true);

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

        renderBreakdown();
        initCompareSlider();
        initBlueCursorSparks();
        initWindGrid();
        initToolsRibbon();
        initHero3D();

        // Restore saved custom GLB model if user uploaded one previously
        if (assetMemoryCache.heroGlbModel && assetMemoryCache.heroGlbModel.dataUrl) {
          loadGlbFromArrayBuffer(
            dataUrlToArrayBuffer(assetMemoryCache.heroGlbModel.dataUrl),
            assetMemoryCache.heroGlbModel.name || 'Custom.glb'
          );
        }

        // Fetch real Sketchfab thumbnails for MushroomTech & Sindbad
        fetchSketchfabThumbs();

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

        // Hero GLB File Picker & Drag-and-Drop
        document.getElementById('heroGlbInput')?.addEventListener('change', (e) => handleGlbFile(e.target.files[0]));
        document.getElementById('heroGlbResetBtn')?.addEventListener('click', async () => {
          setHeroModelObject(buildRealEZLogoFromOBJ(EZ_LOGO_OBJ_DATA), 'EZ 3D LOGO • AUTO-SPIN');
          document.getElementById('heroGlbResetBtn').classList.add('hidden');
          await saveAsset('heroGlbModel', null);
          showToast('تمت استعادة مجسم شعار EZ الحقيقي');
        });

        const stageCard = document.getElementById('hero3dStageCard');
        const dropOverlay = document.getElementById('glbDropOverlay');
        if (stageCard && dropOverlay) {
          ['dragenter', 'dragover'].forEach((evt) => {
            stageCard.addEventListener(evt, (e) => {
              e.preventDefault();
              stageCard.classList.add('drop-active');
              dropOverlay.classList.remove('hidden');
            });
          });
          ['dragleave', 'drop'].forEach((evt) => {
            stageCard.addEventListener(evt, (e) => {
              e.preventDefault();
              stageCard.classList.remove('drop-active');
              dropOverlay.classList.add('hidden');
            });
          });
          stageCard.addEventListener('drop', (e) => {
            const file = e.dataTransfer?.files?.[0];
            if (file && /\.(glb|gltf)$/i.test(file.name)) handleGlbFile(file);
            else showToast('يرجى إفلات ملف بصيغة .GLB أو .GLTF');
          });
        }

        // Theme, Language, Mobile Menu
        document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
          applyTheme(document.documentElement.classList.contains('light-mode') ? 'dark' : 'light');
        });
        document.getElementById('langToggleBtn')?.addEventListener('click', () => {
          applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
        });
        document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
          document.getElementById('mobileMenu')?.classList.toggle('hidden');
        });
        document.querySelectorAll('.mobile-nav-link').forEach(a => a.addEventListener('click', () => {
          document.getElementById('mobileMenu')?.classList.add('hidden');
        }));

        document.getElementById('navTypoBtn')?.addEventListener('click', () => document.getElementById('typoPanel').classList.toggle('hidden'));
        document.getElementById('closeTypoPanelBtn')?.addEventListener('click', () => document.getElementById('typoPanel').classList.add('hidden'));
        ['rangeLetterSpacing', 'rangeWordSpacing', 'rangeLineHeight'].forEach((id) => {
          document.getElementById(id)?.addEventListener('input', () => {
            applyTypography(
              document.getElementById('rangeLetterSpacing').value,
              document.getElementById('rangeWordSpacing').value,
              document.getElementById('rangeLineHeight').value
            );
          });
        });
        document.getElementById('resetTypoBtn')?.addEventListener('click', () => applyTypography(0, 0, 1.65));

        // Portfolio Filters, PDF Extractor, Delete Mode, Restore, Manage Modal
        document.querySelectorAll('.filter-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeFilter = btn.dataset.filter;
            document.querySelectorAll('.filter-btn').forEach((b) => {
              const act = b === btn;
              b.classList.toggle('bg-crimson', act);
              b.classList.toggle('text-white', act);
              b.classList.toggle('bg-white/5', !act);
              b.classList.toggle('text-zinc-300', !act);
            });
            renderProjects();
          });
        });

        document.getElementById('pdfFileInput')?.addEventListener('change', (e) => extractArtworksFromPdf(e.target.files[0]));

        // Drag & Drop Reorder Mode Controls
        document.getElementById('toggleReorderModeBtn')?.addEventListener('click', () => toggleReorderMode(!reorderModeActive));
        document.getElementById('doneReorderBtn')?.addEventListener('click', () => {
          toggleReorderMode(false);
          showToast('تم حفظ الترتيب الجديد لأعمالك بنجاح');
        });
        document.getElementById('resetOrderBtn')?.addEventListener('click', () => {
          localStorage.removeItem('etharProjectOrder');
          applySavedProjectOrder(null);
          renderProjects();
          showToast('تمت استعادة الترتيب الافتراضي (أعمال 3D أولاً)');
        });

        document.getElementById('toggleDeleteModeBtn')?.addEventListener('click', (e) => {
          deleteModeActive = !deleteModeActive;
          if (deleteModeActive && reorderModeActive) toggleReorderMode(false);
          e.currentTarget.classList.toggle('border-crimson', deleteModeActive);
          e.currentTarget.classList.toggle('bg-crimson/20', deleteModeActive);
          renderProjects();
        });
        document.getElementById('restoreDeletedBtn')?.addEventListener('click', () => {
          deletedProjectIds.clear();
          localStorage.setItem('etharDeletedProjects', '[]');
          renderProjects();
          showToast('تمت استعادة جميع الأعمال المحذوفة بنجاح');
        });
        document.getElementById('openManageModalBtn')?.addEventListener('click', () => {
          renderManageModal();
          document.getElementById('manageModal').classList.remove('hidden');
        });
        document.getElementById('closeManageModalBtn')?.addEventListener('click', () => document.getElementById('manageModal').classList.add('hidden'));
        document.getElementById('closeProjectModalBtn')?.addEventListener('click', () => document.getElementById('projectModal').classList.add('hidden'));
        document.getElementById('projectModal')?.addEventListener('click', (e) => {
          if (e.target.id === 'projectModal') document.getElementById('projectModal').classList.add('hidden');
        });
        window.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') document.getElementById('projectModal')?.classList.add('hidden');
        });

        // Before / After Tabs & Inline Editor
        document.querySelectorAll('.bd-tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeBdKey = btn.dataset.bd;
            document.querySelectorAll('.bd-tab-btn').forEach((b) => {
              const act = b === btn;
              b.classList.toggle('bg-crimson', act);
              b.classList.toggle('text-white', act);
              b.classList.toggle('text-zinc-300', !act);
            });
            renderBreakdown();
          });
        });
        document.getElementById('toggleBdEditorBtn')?.addEventListener('click', () => document.getElementById('bdEditorPanel').classList.toggle('hidden'));
        document.getElementById('closeBdEditorBtn')?.addEventListener('click', () => document.getElementById('bdEditorPanel').classList.add('hidden'));

        const bindBreakdownImageUpload = (inputId, side, successMessage) => {
          document.getElementById(inputId)?.addEventListener('change', (event) => {
            const file = event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = async () => {
              breakdownItems[activeBdKey][`${side}Img`] = '';
              await saveAsset(`bd_${activeBdKey}_${side}`, reader.result);
              renderBreakdown();
              showToast(successMessage);
            };
            reader.onerror = () => showToast('تعذرت قراءة ملف الصورة');
            reader.readAsDataURL(file);
          });
        };
        bindBreakdownImageUpload('bdBeforeFile', 'before', 'تم تحديث صورة "قبل" بنجاح');
        bindBreakdownImageUpload('bdAfterFile', 'after', 'تم تحديث صورة "بعد" بنجاح');
        document.getElementById('saveBdEditBtn')?.addEventListener('click', () => {
          const item = breakdownItems[activeBdKey];
          item.beforeLabel = document.getElementById('bdBeforeLabelInput').value.trim() || item.beforeLabel;
          item.afterLabel = document.getElementById('bdAfterLabelInput').value.trim() || item.afterLabel;
          item.title = document.getElementById('bdTitleInput').value.trim() || item.title;
          const bUrl = document.getElementById('bdBeforeUrlInput').value.trim();
          const aUrl = document.getElementById('bdAfterUrlInput').value.trim();
          if (bUrl) item.beforeImg = bUrl;
          if (aUrl) item.afterImg = aUrl;
          localStorage.setItem('etharBreakdownMeta', JSON.stringify(breakdownItems));
          renderBreakdown();
          showToast('تم حفظ تعديلات قبل وبعد بنجاح');
        });

        // Sketchfab 3D Lab Model Switcher (MushroomTech & Sindbad)
        document.querySelectorAll('.sf-model-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.sfId;
            document.getElementById('sketchfabLabIframe').src = `https://sketchfab.com/models/${id}/embed?autospin=0.2&ui_theme=dark&dnt=1`;
            document.getElementById('sfLabTitle').textContent = btn.dataset.sfTitle;
            document.getElementById('sfLabExternalLink').href = btn.dataset.sfUrl;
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

        // Showreel Modal
        const openReel = () => {
          const savedReel = localStorage.getItem('etharReelUrl') || embedded.reelUrl || '';
          if (savedReel && buildVideoEmbedHtml(savedReel)) {
            document.getElementById('reelViewport').innerHTML = buildVideoEmbedHtml(savedReel);
            const reelInput = document.getElementById('reelUrlInput');
            if (reelInput) reelInput.value = savedReel;
          }
          document.getElementById('showreelModal')?.classList.remove('hidden');
        };
        ['navShowreelBtn', 'heroShowreelBtn', 'mobileShowreelBtn'].forEach((id) => {
          document.getElementById(id)?.addEventListener('click', openReel);
        });
        document.getElementById('closeShowreelBtn')?.addEventListener('click', () => {
          document.getElementById('showreelModal')?.classList.add('hidden');
        });
        document.getElementById('showreelModal')?.addEventListener('click', (e) => {
          if (e.target.id === 'showreelModal') document.getElementById('showreelModal')?.classList.add('hidden');
        });
        document.getElementById('saveReelUrlBtn')?.addEventListener('click', () => {
          const url = (document.getElementById('reelUrlInput')?.value || '').trim();
          const html = buildVideoEmbedHtml(url);
          if (!html) { showToast('يرجى إدخال رابط YouTube أو Vimeo أو MP4 صالح'); return; }
          localStorage.setItem('etharReelUrl', url);
          document.getElementById('reelViewport').innerHTML = html;
          showToast('تم تفعيل فيديو Showreel بنجاح');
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

        // Export & Online HR Publishing Modal Controls
        document.getElementById('exportEditableBtn')?.addEventListener('click', () => exportSiteHtml(false, 'ethar-portfolio-editable.html'));
        document.getElementById('exportCleanBtn')?.addEventListener('click', () => {
          const savedToken = localStorage.getItem('etharNetlifyToken') || '';
          const savedSiteId = localStorage.getItem('etharNetlifySiteId') || '';
          const savedLiveUrl = localStorage.getItem('etharPublishedLiveUrl') || '';
          const tokEl = document.getElementById('netlifyTokenInput');
          const sidEl = document.getElementById('netlifySiteIdInput');
          if (tokEl && !tokEl.value && savedToken) tokEl.value = savedToken;
          if (sidEl && !sidEl.value && savedSiteId) sidEl.value = savedSiteId;
          if (savedLiveUrl) {
            document.getElementById('publishedLiveUrlInput').value = savedLiveUrl;
            document.getElementById('openPublishedUrlLink').href = savedLiveUrl;
            document.getElementById('publishedUrlResultBox')?.classList.remove('hidden');
          }
          document.getElementById('publishOnlineModal')?.classList.remove('hidden');
        });
        document.getElementById('closePublishModalBtn')?.addEventListener('click', () => {
          document.getElementById('publishOnlineModal')?.classList.add('hidden');
        });
        document.getElementById('publishOnlineModal')?.addEventListener('click', (e) => {
          if (e.target.id === 'publishOnlineModal') document.getElementById('publishOnlineModal')?.classList.add('hidden');
        });
        document.getElementById('directNetlifyPublishBtn')?.addEventListener('click', publishDirectToNetlifyOnline);
        document.getElementById('previewHrCleanBtn')?.addEventListener('click', previewCleanHrVersion);
        document.getElementById('downloadHrZipBtn')?.addEventListener('click', downloadHrZipPackage);
        document.getElementById('downloadHrIndexBtn')?.addEventListener('click', () => exportSiteHtml(true, 'index.html'));
        document.getElementById('copyPublishedUrlBtn')?.addEventListener('click', () => {
          const inp = document.getElementById('publishedLiveUrlInput');
          if (!inp || !inp.value) return;
          copyTextAndNotify(inp.value, 'تم نسخ رابط موقعك المباشر للـ HR بنجاح');
        });

        // Secret Shortcut Ctrl+Shift+E to toggle owner editing controls
        window.addEventListener('keydown', (e) => {
          if (e.ctrlKey && e.shiftKey && (e.key === 'E' || e.key === 'e')) {
            e.preventDefault();
            document.body.classList.toggle('client-view-mode');
            showToast(document.body.classList.contains('client-view-mode') ? 'تم تفعيل وضع عرض العملاء' : 'تم إظهار أدوات التعديل');
          }
        });
      } catch (err) {
        console.error('Portfolio Init Error:', err);
      }
    };
