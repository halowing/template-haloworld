/**
 * 서버 데이터 자동 테이블/목록 바인딩 엔진 
 * HTML <template> 태그와 데이터 키 매핑(data-bind="fieldName")을 이용해 서버 데이터를 자동으로 DOM에 렌더링합니다.
 */
export class DataList {
    constructor({ container, templateId, emptyMessage = '데이터가 없습니다.', onRowClick = null }) {
        this.container = typeof container === 'string' ? document.querySelector(container) : container;
        this.template = document.getElementById(templateId);
        this.emptyMessage = emptyMessage;
        this.onRowClick = onRowClick;
    }

    render(items = [], append = false) {
        if (!append) this.container.innerHTML = '';

        if (!items || items.length === 0) {
            if (!append) {
                this.container.innerHTML = `<tr><td colspan="100%" style="text-align:center; padding:20px;">${this.emptyMessage}</td></tr>`;
            }
            return;
        }

        const fragment = document.createDocumentFragment();

        items.forEach(item => {
            const clone = this.template.content.cloneNode(true);
            clone.querySelectorAll('[data-bind]').forEach(el => {
                const key = el.getAttribute('data-bind');
                el.textContent = item[key] ?? '';
            });

            const rootEl = clone.firstElementChild;
            if (rootEl && this.onRowClick) {
                rootEl.style.cursor = 'pointer';
                rootEl.addEventListener('click', () => this.onRowClick(item));
            }
            fragment.appendChild(clone);
        });

        this.container.appendChild(fragment);
    }
}
