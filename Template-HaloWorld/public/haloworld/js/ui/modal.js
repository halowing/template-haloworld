/**
 * Alert, Confirm, 커스텀 모달 응답창 
 */
export class Modal {
    static show({ title = '알림', message = '', type = 'alert' }) {
        return new Promise((resolve) => {
            const backdrop = document.createElement('div');
            backdrop.className = 'hw-modal-backdrop';
            backdrop.setAttribute('role', 'dialog');
            backdrop.setAttribute('aria-modal', 'true');

            const cancelBtnHtml = type === 'confirm' 
                ? `<button type="button" class="hw-btn hw-btn-secondary" data-action="cancel">취소</button>` : '';

            backdrop.innerHTML = `
                <div class="hw-modal">
                    <div class="hw-modal-header">${title}</div>
                    <div class="hw-modal-body">${message}</div>
                    <div class="hw-modal-footer">
                        ${cancelBtnHtml}
                        <button type="button" class="hw-btn hw-btn-primary" data-action="ok">확인</button>
                    </div>
                </div>
            `;

            const close = (result) => {
                backdrop.remove();
                resolve(result);
            };

            backdrop.querySelector('[data-action="ok"]').addEventListener('click', () => close(true));
            backdrop.querySelector('[data-action="cancel"]')?.addEventListener('click', () => close(false));

            document.body.appendChild(backdrop);
            backdrop.querySelector('[data-action="ok"]').focus();
        });
    }

    static alert(message, title = '알림') {
        return this.show({ title, message, type: 'alert' });
    }

    static confirm(message, title = '확인') {
        return this.show({ title, message, type: 'confirm' });
    }
}
