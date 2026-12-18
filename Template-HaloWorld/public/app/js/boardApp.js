/**
 * 
 */
// app/js/boardApp.js
import * as HW from '../../haloworld/js/index.js';
import { locales } from './locales.js';

const i18n = new HW.I18n(locales, 'ko');
const router = new HW.Router();
let swiper = null;

// 1. 자동 목록 바인딩 초기화
const boardList = new HW.DataList({
    container: '#boardTbody',
    templateId: 'boardRowTpl',
    onRowClick: (row) => HW.Modal.alert(`선택한 글: ${row.title}`, '상세보기')
});

// 2. 게시판 데이터 로드 및 구형 페이지네이션 연동
async function fetchBoard(page = 1, append = false) {
    try {
        // 실제 API 연동 시: const res = await HW.Ajax.read('/api/board', { page });
        // 데모용 더미 데이터
        const res = {
            totalCount: 125,
            items: Array.from({ length: 10 }, (_, idx) => ({
                id: (page - 1) * 10 + idx + 1,
                title: `Haloworld 템플릿 게시글 #${(page - 1) * 10 + idx + 1}`,
                writer: '관리자',
                createdAt: '2026-12-18'
            }))
        };

        boardList.render(res.items, append);

        new HW.Pagination({
            container: '#boardPagination',
            totalCount: res.totalCount,
            currentPage: page,
            onPageChange: (nextPage) => fetchBoard(nextPage, false)
        });
    } catch (e) {
        console.error(e);
    }
}

// 3. 초기화 및 이벤트 연결
document.addEventListener('DOMContentLoaded', () => {
    i18n.applyToDOM();

    // 좌우 스와이프 초기화
    swiper = HW.FeedScroller.initHorizontalSwipe({
        containerSelector: '#appSwipeView',
        onPageSlide: (idx) => router.navigate({ menu: idx === 0 ? 'list' : 'write' })
    });

    // 접근성 URL 라우팅 등록 (#menu=list, #menu=write)
    router.register('default', () => { swiper.goToSlide(0); fetchBoard(1); });
    router.register('list', () => { swiper.goToSlide(0); fetchBoard(1); });
    router.register('write', () => { swiper.goToSlide(1); });
    router.resolve();

    // 버튼 이벤트
    document.getElementById('btnLangKo').addEventListener('click', () => i18n.setLanguage('ko'));
    document.getElementById('btnLangEn').addEventListener('click', () => i18n.setLanguage('en'));
    document.getElementById('btnGoList').addEventListener('click', () => router.navigate({ menu: 'list' }));
    document.getElementById('btnGoWrite').addEventListener('click', () => router.navigate({ menu: 'write' }));

    // 폼 저장 (개인정보 암호화 + 청크 업로드)
    document.getElementById('writeForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const rawData = Object.fromEntries(new FormData(e.target).entries());

        // 개인정보(phone) 암호화
        const securePayload = await HW.CryptoModule.encryptFields(rawData, ['phone'], 'HALOWORLD_KEY_16');

        // 첨부파일 존재 시 분할 업로드
        const fileInput = document.getElementById('attachFile');
        if (fileInput.files.length > 0) {
            const uploader = new HW.ChunkUploader({ uploadUrl: '/api/upload/chunk' });
            const fileMeta = await uploader.upload(fileInput.files[0]);
            securePayload.fileId = fileMeta.fileId;
        }

        await HW.Ajax.create('/api/board', securePayload);
        await HW.Modal.alert('게시글이 안전하게 등록되었습니다.');
        router.navigate({ menu: 'list' });
    });
});
