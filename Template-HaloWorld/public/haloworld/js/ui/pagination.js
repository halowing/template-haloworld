/**
 * 구형 페이지 네비게이션바 (처음/이전/1~10/다음/끝)
 * [처음] [이전] 1 2 3 4 5 6 7 8 9 10 [다음] [끝] 형태의 블록 단위 페이지네이션을 생성합니다.
 */
export class Pagination {
    constructor({ container, totalCount, pageSize = 10, blockSize = 10, currentPage = 1, onPageChange }) {
        this.container = typeof container === 'string' ? document.querySelector(container) : container;
        this.totalCount = totalCount;
        this.pageSize = pageSize;
        this.blockSize = blockSize;
        this.currentPage = currentPage;
        this.onPageChange = onPageChange;
        this.render();
    }

    render() {
        if (!this.container) return;
        const totalPages = Math.max(1, Math.ceil(this.totalCount / this.pageSize));
        const currentBlock = Math.ceil(this.currentPage / this.blockSize);
        const startPage = (currentBlock - 1) * this.blockSize + 1;
        const endPage = Math.min(startPage + this.blockSize - 1, totalPages);

        let html = `<nav class="hw-pagination" aria-label="페이지 탐색">`;
        
        // 처음 & 이전 블록
        html += `<button class="hw-page-item ${this.currentPage === 1 ? 'disabled' : ''}" data-page="1">« 처음</button>`;
        html += `<button class="hw-page-item ${startPage === 1 ? 'disabled' : ''}" data-page="${Math.max(1, startPage - 1)}">‹ 이전</button>`;

        // 페이지 번호 루프
        for (let i = startPage; i <= endPage; i++) {
            html += `<button class="hw-page-item ${i === this.currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
        }

        // 다음 블록 & 끝
        html += `<button class="hw-page-item ${endPage === totalPages ? 'disabled' : ''}" data-page="${Math.min(totalPages, endPage + 1)}">다음 ›</button>`;
        html += `<button class="hw-page-item ${this.currentPage === totalPages ? 'disabled' : ''}" data-page="${totalPages}">끝 »</button>`;
        html += `</nav>`;

        this.container.innerHTML = html;
        this.container.querySelectorAll('.hw-page-item:not(.disabled)').forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentPage = Number(btn.dataset.page);
                this.render();
                if (this.onPageChange) this.onPageChange(this.currentPage);
            });
        });
    }
}
