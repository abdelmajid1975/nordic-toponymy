class NordicToponymEngine {
    constructor(data, minScore = 65.0) {
        this.suffixes = data.nordic_suffixes || {};
        this.arabicRoots = data.arabic_roots || [];
        this.laws = data.laws || [];
        this.minScore = minScore;
    }

    splitCompound(toponym) {
        const w = toponym.toLowerCase().trim();
        const sortedSuffixes = Object.keys(this.suffixes).sort((a, b) => b.length - a.length);
        
        for (const suffix of sortedSuffixes) {
            if (w.endsWith(suffix) && w.length > suffix.length + 1) {
                const prefix = w.slice(0, -suffix.length);
                const cleanPrefix = prefix.length > 3 ? prefix.replace(/n$/, '') : prefix;
                return {
                    isCompound: true,
                    prefix: prefix,
                    cleanPrefix: cleanPrefix,
                    suffix: suffix,
                    suffixInfo: this.suffixes[suffix]
                };
            }
        }
        return { isCompound: false, prefix: w, cleanPrefix: w, suffix: null };
    }

    normalizeNordic(word) {
        let w = word.toLowerCase().trim();
        const appliedLaws = [];

        if (/[äöyæø]/.test(w)) {
            appliedLaws.push("القانون 6: التناغم الصوتي الممال (Ä, Ö, Y)");
        } else {
            appliedLaws.push("القانون 6: التناغم الصوتي المفخم (A, O, U)");
        }

        if (/([ptksl])\1/.test(w)) {
            w = w.replace(/([ptksl])\1/g, '$1');
            appliedLaws.push("القانون 7: فك التضعيف الصامتي");
        }

        let skel = w.replace(/[aeiouyäöåæøáéíóú]/g, '');
        skel = skel.replace(/[kgcqj]/g, 'K')
                   .replace(/[h]/g, 'H')
                   .replace(/[pvfbw]/g, 'P')
                   .replace(/[tdðþ]/g, 'T')
                   .replace(/[szšč]/g, 'S');
        return { skeleton: skel.toUpperCase(), laws: appliedLaws };
    }

    normalizeArabic(root) {
        let w = root.replace(/[\u064B-\u065F]/g, '').trim();
        w = w.replace(/ة$/, '')
             .replace(/[قخغج]/g, 'K')
             .replace(/[حعأإآءهـ]/g, 'H')
             .replace(/[بفو]/g, 'P')
             .replace(/[م]/g, 'M')
             .replace(/[صضسزثش]/g, 'S')
             .replace(/[طظتددذ]/g, 'T')
             .replace(/[ل]/g, 'L')
             .replace(/[ر]/g, 'R')
             .replace(/[ن]/g, 'N')
             .replace(/[ايى]/g, '');
        return w;
    }

    calculateSimilarity(nSkel, arSkel) {
        if (!nSkel || !arSkel) return { score: 0, type: "" };
        const arReduced = arSkel.replace(/H/g, '');

        if (nSkel === arSkel || (arReduced && nSkel === arReduced)) {
            return { score: 100.0, type: "مطابقة صوتية تامة (القوانين 1، 2، 3)" };
        }

        const sortStr = s => s.split('').sort().join('');
        if ((nSkel.length === arSkel.length && sortStr(nSkel) === sortStr(arSkel)) ||
            (arReduced && nSkel.length === arReduced.length && sortStr(nSkel) === sortStr(arReduced))) {
            return { score: 95.0, type: "مطابقة بالقلب المكاني للسوائل (القانون 5)" };
        }

        const target = arReduced || arSkel;
        const distance = this.levenshtein(nSkel, target);
        const maxLen = Math.max(nSkel.length, target.length);
        const score = Math.round(((maxLen - distance) / maxLen) * 1000) / 10;

        return { score: score, type: "مطابقة صوتية جزئية (تغير أو زيادة صامت)" };
    }

    levenshtein(a, b) {
        const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);
        for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
        for (let i = 1; i <= b.length; i++) {
            for (let j = 1; j <= a.length; j++) {
                matrix[i][j] = b[i - 1] === a[j - 1]
                    ? matrix[i - 1][j - 1]
                    : Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1);
            }
        }
        return matrix[b.length][a.length];
    }

    matchPart(part) {
        const norm = this.normalizeNordic(part);
        const nSkel = norm.skeleton;
        const results = this.arabicRoots
            .map(item => {
                const arSkel = this.normalizeArabic(item.root);
                const sim = this.calculateSimilarity(nSkel, arSkel);
                return { ...item, score: sim.score, matchType: sim.type };
            })
            .filter(res => res.score >= this.minScore)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);

        return { text: part, skeleton: nSkel, laws: norm.laws, matches: results };
    }

    analyze(toponym) {
        const split = this.splitCompound(toponym);
        if (split.isCompound) {
            return {
                toponym,
                isCompound: true,
                prefix: this.matchPart(split.cleanPrefix),
                suffix: { ...this.matchPart(split.suffix), info: split.suffixInfo }
            };
        }
        return {
            toponym,
            isCompound: false,
            single: this.matchPart(toponym)
        };
    }
}
