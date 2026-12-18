/**
 * 다국어(Multi-language) 지원 모듈
 */
export class I18n {
    constructor(dictionaries = {}, defaultLang = 'ko') {
        this.dictionaries = dictionaries;
        this.currentLang = localStorage.getItem('hw_lang') || defaultLang;
    }

    setLanguage(lang) {
        if (!this.dictionaries[lang]) return;
        this.currentLang = lang;
        localStorage.setItem('hw_lang', lang);
        document.documentElement.lang = lang;
        this.applyToDOM();
    }

    t(key, params = {}) {
        let text = this.dictionaries[this.currentLang]?.[key] || key;
        Object.keys(params).forEach(k => {
            text = text.replace(new RegExp(`{${k}}`, 'g'), params[k]);
        });
        return text;
    }

    applyToDOM(root = document) {
        root.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = this.t(key);
            } else {
                el.textContent = this.t(key);
            }
        });
    }
}
