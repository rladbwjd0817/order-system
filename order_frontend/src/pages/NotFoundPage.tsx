export default function NotFoundPage() {
  return (
    <div className="status-page">
      <div className="status-page__icon">🔍</div>
      <h1 className="status-page__title">페이지를 찾을 수 없습니다</h1>
      <p className="status-page__desc">
        잘못된 인증번호이거나 존재하지 않는 주소입니다.<br />
        URL을 다시 확인해 주세요.
      </p>
    </div>
  );
}
