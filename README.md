# 🧭 Nord-Arabic Comparative Toponymy Engine (v2.0)
### المعجم المقارن للطبونيميا الشمالية والعربية

* 🌐 **Live Web App | التطبيق التفاعلي:** [abdelmajid1975.github.io/nordic-toponymy](https://github.io)
* 📄 **Research Paper (English):** [research-en.pdf](research-en.pdf)
* 📄 **الورقة البحثية (العربية):** [research-ar.pdf](research-ar.pdf)

---

## 📖 Overview | نبذة عن المشروع

**English:**  
The **Nord-Arabic Comparative Toponymy Engine** is an open-source computational linguistics tool and lexical database designed to investigate phonological, morphological, and semantic correspondences between Northern European place names (*Finland, Sweden, Norway, Iceland, and Sápmi*) and Classical Arabic triliteral roots. Using a custom consonantal skeleton extraction algorithm and modified Levenshtein distance scoring, the engine evaluates etymological alignments governed by seven systematic laws of phonological shift.

**العربية:**  
**المعجم المقارن للطبونيميا الشمالية والعربية** هو أداة لسانية حاسوبية وقاعدة بيانات مفتوحة المصدر مصممة لدراسة التطابقات الصوتية والصرفية والدلالية بين أسماء الأماكن في شمال أوروبا (*فنلندا، السويد، النرويج، أيسلندا، وبلاد السامي*) والجذور الثلاثية في اللغة العربية. يعتمد المحرك على خوارزمية لاستخراج الهيكل الصامتي وحساب مسافة التطابق وفق سبعة قوانين منهجية للتحول الصوتي.

---

## ✨ Key Features | أبرز المميزات

* **Interactive Toponym Analyzer:** Automatic morphological decomposition of compound Nordic place names (Prefix + Geographical Suffix).
* **Comprehensive Lexical Database:** Includes **56** Nordic geographical suffixes/landmarks, **94** Classical Arabic roots, and detailed geomorphological proofs.
* **Seven Laws of Phonological Shift:** Formalized acoustic and articulatory rules bridging Uralic, North Germanic, and Semitic phonetic systems.
* **Bilingual Interface & Speech Synthesis:** Full support for Arabic and English with built-in pronunciation for both Nordic toponyms and Arabic roots.
* **Academic Documentation:** Direct access to full research papers in both English and Arabic, complete with statistical analysis and source code appendices.

---

## 🗂 Repository Structure | بنية المستودع

```text
nordic-toponymy/
├── index.html        # Bilingual responsive web interface (Arabic / English)
├── analyzer.js       # Core phonological normalization & Levenshtein matching engine
├── data.json         # Structured lexical corpus (laws, suffixes, roots, directory, geo-proofs)
├── research-en.pdf   # Full academic paper in English (with statistical analysis & code appendix)
├── research-ar.pdf   # Full academic paper in Arabic (with statistical analysis & code appendix)
└── README.md         # Project documentation
```

---

## 🔬 The Seven Laws of Phonological Shift | القوانين السبعة

1. **Pharyngeal & Uvular Reduction Law:** `(ع / ح) ↔ (H / Ø) | (ق / خ / غ) ↔ (K)`
2. **Closed Labial Interchange Law:** `(ب / ف / م / و) ↔ (P / V / M / F)`
3. **De-emphaticization Law:** `(ص / ط / ض / ظ) ↔ (S / T / D)`
4. **Sensory Onomatopoeia Law:** Cross-linguistic convergence via vocal-tract mimicry of natural phenomena.
5. **Liquid & Sibilant Metathesis Law:** Positional transposition of `(ل / ر / س / ب)` while preserving root semantics.
6. **Vowel Harmony & Fronting Law:** Fronted roots `{Ä, Ö, Y, Æ, Ø}` vs. Back roots `{A, O, U}`.
7. **Consonant Gemination & Gradation Law:** Arabic *Shadda* ↔ Nordic plosive gemination `(pp / tt / kk / ll / nn)`.

---

## 📚 Academic Citation | الاستشهاد الأكاديمي

If you use this software or dataset in your linguistic research, please cite it as:

> **Abdelmajid (2026).** *Comparative Phonological and Semantic Analysis of Nordic and Arabic Toponymy: A Computational Approach (v2.0)*. GitHub Repository: `https://github.com`

---

## 📄 License | الترخيص
This project is open-source and available for academic, educational, and non-commercial research purposes.
