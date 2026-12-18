/**
 * 대용량 파일 청크(분할) 업로드 모듈
 * 대용량 파일을 지정된 청크 크기(기본 5MB)로 분할하여 순차/병렬 전송하고 진행률을 콜백으로 알립니다.
 */
import { Loader } from '../ui/loader.js';

export class ChunkUploader {
    constructor({ uploadUrl, chunkSize = 5 * 1024 * 1024, onProgress = null }) {
        this.uploadUrl = uploadUrl;
        this.chunkSize = chunkSize;
        this.onProgress = onProgress;
    }

    async upload(file, extraData = {}) {
        const totalChunks = Math.ceil(file.size / this.chunkSize);
        const fileId = `${Date.now()}_${file.name}`;

        Loader.show(`파일 업로드 준비 중... (0%)`);

        try {
            for (let chunkIndex = 0; chunkIndex < totalChunks; chunkIndex++) {
                const start = chunkIndex * this.chunkSize;
                const end = Math.min(start + this.chunkSize, file.size);
                const chunkBlob = file.slice(start, end);

                const formData = new FormData();
                formData.append('file', chunkBlob);
                formData.append('fileId', fileId);
                formData.append('fileName', file.name);
                formData.append('chunkIndex', chunkIndex);
                formData.append('totalChunks', totalChunks);
                Object.entries(extraData).forEach(([k, v]) => formData.append(k, v));

                const response = await fetch(this.uploadUrl, { method: 'POST', body: formData });
                if (!response.ok) throw new Error(`청크 ${chunkIndex + 1}/${totalChunks} 업로드 실패`);

                const percent = Math.round(((chunkIndex + 1) / totalChunks) * 100);
                Loader.show(`파일 업로드 중... (${percent}%)`);
                if (this.onProgress) this.onProgress(percent, chunkIndex + 1, totalChunks);
            }
            return { fileId, fileName: file.name, status: 'COMPLETED' };
        } finally {
            Loader.hide();
        }
    }
}
