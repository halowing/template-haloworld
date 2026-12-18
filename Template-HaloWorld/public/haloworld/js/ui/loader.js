/**
 * 전역 비동기 로딩 오버레이
 * 로딩창과 서버 에러 모달 응답창이 내장된 통신 모듈입니다.
 */
export class Loader {
    static count = 0;

    static show(message = '처리 중입니다...') {
        this.count++;
        let el = document.getElementById('hwGlobalLoader');
        if (!el) {
            el = document.createElement('div');
            el.id = 'hwGlobalLoader';
            el.className = 'hw-loader-backdrop';
            el.setAttribute('role', 'status');
            el.setAttribute('aria-live', 'polite');
            el.innerHTML = `<div class="hw-spinner"></div><p id="hwLoaderMsg" style="margin-top:12px;"></p>`;
            document.body.appendChild(el);
        }
        document.getElementById('hwLoaderMsg').textContent = message;
        el.classList.remove('hw-hidden');
    }

    static hide() {
        this.count = Math.max(0, this.count - 1);
        if (this.count === 0) {
            document.getElementById('hwGlobalLoader')?.classList.add('hw-hidden');
        }
    }
}
