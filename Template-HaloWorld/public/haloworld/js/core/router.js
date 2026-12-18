/**
 * URL 해시/쿼리 기반 다이렉트 메뉴/기능 라우터
 */
export class Router {
    constructor(routes = {}) {
        this.routes = routes;
        window.addEventListener('hashchange', () => this.resolve());
    }

    register(routeKey, handler) {
        this.routes[routeKey] = handler;
    }

    navigate(paramsObj) {
        const query = new URLSearchParams(paramsObj).toString();
        window.location.hash = query;
    }

    resolve() {
        const hash = window.location.hash.replace(/^#/, '');
        const params = Object.fromEntries(new URLSearchParams(hash).entries());
        const targetMenu = params.menu || 'default';

        if (this.routes[targetMenu]) {
            this.routes[targetMenu](params);
            // 웹 접근성: 이동된 메인 컨테이너로 초점 이동
            const mainEl = document.querySelector(`[data-menu="${targetMenu}"]`) || document.querySelector('main');
            if (mainEl) {
                mainEl.setAttribute('tabindex', '-1');
                mainEl.focus({ preventScroll: false });
            }
        }
    }
}
