import PageMeta from "../dashboard/components/common/PageMeta";

export default function CatchAll() {
  const title = "Neta | Not Found";
  const description =
    "Liên kết bạn truy cập có thể đã bị thay đổi hoặc không còn tồn tại.";

  return (
    <>
      <PageMeta title={title} description={description} robots="noindex" />
      <div className="flex min-h-screen items-center justify-center bg-surface px-6 py-24 text-center">
        <div className="max-w-md space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-muted">
            404
          </p>
          <h1 className="text-4xl font-bold text-ink">Không tìm thấy trang</h1>
          <p className="text-base text-muted">{description}</p>
        </div>
      </div>
    </>
  );
}
