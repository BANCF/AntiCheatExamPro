import React, { useEffect, useRef } from 'react';
import { SubmissionStatus } from '../../types/exam';
import {
  CheckCircle2,
  ShieldAlert,
  LogOut,
  Clock,
  Calendar,
  Hash,
  User,
  ShieldCheck,
  RefreshCw,
  Check,
  AlertCircle,
  Download,
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';

export type SubmissionSyncStatus = 'syncing' | 'synced' | 'failed';

interface ExamCompletedProps {
  studentName: string;
  studentClass: string;
  assignedCode: string;
  status: SubmissionStatus;
  submissionId: string;
  submitTime: string;
  syncStatus: SubmissionSyncStatus;
  syncError?: string | null;
  retryAttempt?: number;
  onRetrySync: () => void;
  onDownloadBackup: () => void;
  onExit: () => void;
}

export const ExamCompleted: React.FC<ExamCompletedProps> = ({
  studentName,
  studentClass,
  assignedCode,
  status,
  submissionId,
  submitTime,
  syncStatus,
  syncError,
  retryAttempt = 0,
  onRetrySync,
  onDownloadBackup,
  onExit
}) => {
  const isForceSubmitted = status === 'FORCE_SUBMITTED';
  const isSynced = syncStatus === 'synced';
  const hasFiredConfettiRef = useRef(false);

  useEffect(() => {
    // Only launch celebratory confetti when truly synced and not force submitted
    if (isSynced && !isForceSubmitted && !hasFiredConfettiRef.current) {
      hasFiredConfettiRef.current = true;
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // Ignore if confetti fails
      }
    }
  }, [isSynced, isForceSubmitted]);

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xl text-center space-y-6">
        {/* Status Icon */}
        <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
          {!isSynced ? (
            syncStatus === 'failed' ? (
              <div className="w-20 h-20 rounded-full bg-rose-50 border-2 border-rose-300 text-rose-600 flex items-center justify-center">
                <AlertCircle className="w-10 h-10" />
              </div>
            ) : (
              <div className="w-20 h-20 rounded-full bg-amber-50 border-2 border-amber-300 text-amber-600 flex items-center justify-center">
                <RefreshCw className="w-10 h-10 animate-spin" />
              </div>
            )
          ) : isForceSubmitted ? (
            <div className="w-20 h-20 rounded-full bg-rose-50 border-2 border-rose-200 text-rose-600 flex items-center justify-center">
              <ShieldAlert className="w-10 h-10" />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-200 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
          )}
        </div>

        {/* Title & Message */}
        <div>
          <h1
            className={`text-2xl font-black mb-2 ${
              !isSynced ? 'text-rose-700' : 'text-slate-900'
            }`}
          >
            {!isSynced
              ? 'ĐANG GỬI BÀI - KHÔNG TẮT MÁY, KHÔNG ĐÓNG TRANG'
              : isForceSubmitted
                ? 'Bài Thi Đã Bị Thu Do Vi Phạm Quy Chế'
                : 'Đã Hoàn Thành Bài Kiểm Tra!'}
          </h1>

          <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
            {!isSynced ? (
              syncStatus === 'failed' ? (
                <span className="text-rose-700 font-semibold">
                  ĐANG GỬI BÀI - KHÔNG TẮT MÁY, KHÔNG ĐÓNG TRANG. Máy chủ từ chối hoặc gặp lỗi khi tiếp nhận bài nộp. Vui lòng GỌI GIÁO VIÊN NGAY LẬP TỨC, thử gửi lại hoặc tải file bài làm dự phòng bên dưới!
                </span>
              ) : (
                <span className="text-amber-800 font-semibold">
                  ĐANG GỬI BÀI - KHÔNG TẮT MÁY, KHÔNG ĐÓNG TRANG. Bài làm của bạn đang được truyền lên máy chủ và đã lưu tạm an toàn trên máy. Vui lòng giữ nguyên trang này cho đến khi nhận được xác nhận thành công.
                </span>
              )
            ) : isForceSubmitted ? (
              <span className="text-rose-700 font-medium">
                Hệ thống đã tự động khóa và thu bài của bạn do vượt quá số lần vi phạm (chuyển tab hoặc rời màn hình). Toàn bộ dữ liệu đã được gửi về cho giáo viên.
              </span>
            ) : (
              'Bạn đã hoàn thành bài kiểm tra thành công. Dữ liệu bài làm đã được lưu trữ an toàn trên hệ thống.'
            )}
          </p>
        </div>

        {/* Confidentiality Notice (shown once synced) */}
        {isSynced && (
          <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs flex items-center gap-3 text-left">
            <ShieldCheck className="w-5 h-5 shrink-0 text-indigo-600" />
            <span>
              <strong>Bảo mật kết quả:</strong> Điểm số và đáp án chi tiết được ẩn hoàn toàn để đảm bảo công bằng. Kết quả chính thức sẽ được công bố bởi giáo viên bộ môn.
            </span>
          </div>
        )}

        {/* Receipt Information Card */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs text-left">
          <div className="flex items-center justify-between py-1 border-b border-slate-200">
            <span className="text-slate-500 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-slate-400" /> Thí sinh
            </span>
            <span className="font-semibold text-slate-800">
              {studentName} ({studentClass})
            </span>
          </div>

          <div className="flex items-center justify-between py-1 border-b border-slate-200">
            <span className="text-slate-500 flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5 text-slate-400" /> Mã đề thi
            </span>
            <span className="font-mono font-bold text-purple-700">{assignedCode}</span>
          </div>

          <div className="flex items-center justify-between py-1 border-b border-slate-200">
            <span className="text-slate-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" /> Thời gian nộp
            </span>
            <span className="font-mono font-semibold text-slate-700">
              {new Date(submitTime).toLocaleTimeString('vi-VN')}
            </span>
          </div>

          <div className="flex items-center justify-between py-1">
            <span className="text-slate-500 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" /> Mã biên nhận
            </span>
            <span className="font-mono text-[11px] text-slate-500 truncate max-w-[200px]">
              {submissionId}
            </span>
          </div>
        </div>

        {/* Cloud Sync Status Card */}
        <div className="space-y-3 text-xs text-left">
          {syncStatus === 'synced' && (
            <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 w-full p-3 rounded-xl border border-emerald-200">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-semibold">Đã đồng bộ kết quả lên Bảng điểm giáo viên thành công!</span>
            </div>
          )}

          {syncStatus === 'syncing' && (
            <div className="space-y-2.5 p-3.5 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-950">
              <div className="flex items-center gap-2 font-bold">
                <RefreshCw className="w-4 h-4 text-amber-600 shrink-0 animate-spin" />
                <span>
                  Đang gửi bài làm lên máy chủ...{retryAttempt > 0 ? ` (Thử lại lần ${retryAttempt})` : ''}
                </span>
              </div>
              {syncError && (
                <p className="text-[11px] text-amber-800">{syncError}</p>
              )}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={onRetrySync}
                  className="px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg text-xs cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Gửi lại ngay</span>
                </button>
                <button
                  type="button"
                  onClick={onDownloadBackup}
                  className="px-3 py-2 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-lg text-xs cursor-pointer border border-slate-300 flex items-center gap-1.5 shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải file bài làm dự phòng</span>
                </button>
              </div>
            </div>
          )}

          {syncStatus === 'failed' && (
            <div className="space-y-2.5 p-3.5 rounded-xl bg-rose-50 border-2 border-rose-400 text-rose-950">
              <div className="flex items-start gap-2 font-bold text-rose-800">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>Gửi bài thất bại! Vui lòng GỌI GIÁO VIÊN NGAY và không đóng trình duyệt.</span>
              </div>
              {syncError && (
                <p className="text-[11px] text-rose-800 bg-white/80 p-2 rounded-lg border border-rose-200 font-mono">
                  {syncError}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={onRetrySync}
                  className="px-3 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-xs cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Gửi lại ngay</span>
                </button>
                <button
                  type="button"
                  onClick={onDownloadBackup}
                  className="px-3 py-2 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-lg text-xs cursor-pointer border border-slate-300 flex items-center gap-1.5 shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải file bài làm dự phòng</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Exit Button (Locked until synced) */}
        <div className="pt-2">
          <button
            type="button"
            disabled={!isSynced}
            onClick={onExit}
            className="w-full py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            {isSynced ? (
              <>
                <LogOut className="w-4 h-4" />
                <span>Thoát Phòng Thi</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Khóa thoát cho đến khi gửi bài thành công</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
