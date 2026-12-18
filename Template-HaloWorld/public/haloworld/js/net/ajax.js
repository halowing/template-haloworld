/**
 * CRUD 전용 Fetch 래퍼 (로딩바 자동 연동)
 */
import { Loader } from '../ui/loader.js';
import { Modal } from '../ui/modal.js';

export class Ajax {
    static async request(url, { method = 'GET', params = null, data = null, headers = {}, showLoader = true, autoErrorModal = true } = {}) {
        let fullUrl = url;
        if (params) {
            const qs = new URLSearchParams(params).toString();
            fullUrl += (url.includes('?') ? '&' : '?') + qs;
        }

        const config = {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                ...headers
            }
        };

        if (data && method !== 'GET') {
            config.body = data instanceof FormData ? data : JSON.stringify(data);
            if (data instanceof FormData) delete config.headers['Content-Type'];
        }

        if (showLoader) Loader.show();

        try {
            const response = await fetch(fullUrl, config);
            const result = response.status === 204 ? null : await response.json().catch(() => null);

            if (!response.ok) {
                const errMsg = result?.message || `요청 처리 중 오류가 발생했습니다. (HTTP ${response.status})`;
                throw new Error(errMsg);
            }
            return result;
        } catch (error) {
            if (autoErrorModal) {
                await Modal.alert(error.message, '서버 응답 오류');
            }
            throw error;
        } finally {
            if (showLoader) Loader.hide();
        }
    }

    static create(url, data, opts) { return this.request(url, { ...opts, method: 'POST', data }); }
    static read(url, params, opts) { return this.request(url, { ...opts, method: 'GET', params }); }
    static update(url, data, opts) { return this.request(url, { ...opts, method: 'PUT', data }); }
    static delete(url, params, opts) { return this.request(url, { ...opts, method: 'DELETE', params }); }
}
