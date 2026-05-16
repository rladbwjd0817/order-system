import type { CSSProperties } from 'react';

const styles: Record<string, CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f1f8e9',
    gap: 16,
    padding: 24,
    textAlign: 'center',
  },
  icon: { fontSize: 64 },
  title: { fontSize: 24, fontWeight: 700, color: '#1b5e20' },
  desc: { fontSize: 15, color: '#555', lineHeight: 1.6 },
};

export default function NotFoundPage() {
  return (
    <div style={styles.container}>
      <div style={styles.icon}>🔍</div>
      <h1 style={styles.title}>페이지를 찾을 수 없습니다</h1>
      <p style={styles.desc}>
        잘못된 인증번호이거나 존재하지 않는 주소입니다.<br />
        URL을 다시 확인해 주세요.
      </p>
    </div>
  );
}
