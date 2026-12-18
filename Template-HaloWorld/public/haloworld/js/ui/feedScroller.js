/**
 * 페이스북 스타일 상하 무한스크롤 & 좌우 스와이프 
 */
export class FeedScroller {
    // 1. 상하 무한 스크롤 (IntersectionObserver 기반)
    static initVerticalInfinite({ sentinelSelector, onLoadMore }) {
        const sentinel = document.querySelector(sentinelSelector);
        if (!sentinel) return;

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                onLoadMore();
            }
        }, { threshold: 0.1 });

        observer.observe(sentinel);
        return observer;
    }

    // 2. 좌우 스와이프 페이지 이동 (모바일/데스크톱 드래그 및 스냅 지원)
    static initHorizontalSwipe({ containerSelector, onPageSlide }) {
        const container = document.querySelector(containerSelector);
        if (!container) return;

        let currentIndex = 0;
        container.addEventListener('scroll', () => {
            const newIndex = Math.round(container.scrollLeft / container.clientWidth);
            if (newIndex !== currentIndex) {
                currentIndex = newIndex;
                if (onPageSlide) onPageSlide(currentIndex);
            }
        });

        return {
            goToSlide(index) {
                container.scrollTo({ left: container.clientWidth * index, behavior: 'smooth' });
            }
        };
    }
}
