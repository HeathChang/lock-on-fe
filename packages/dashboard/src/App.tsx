import { colors, spacing, typography } from '@lockon/ui';

// V1 골격 placeholder. 분석 대시보드 본체는 sub-goal #7~#9 에서 구현.
export function App() {
  return (
    <main
      style={{
        fontFamily: typography.fontFamily,
        color: colors.textMain,
        backgroundColor: colors.bgMain,
        padding: spacing.xl,
        minHeight: '100vh',
      }}
    >
      <h1 style={{ fontSize: typography.size['3xl'], fontWeight: typography.weight.bold }}>
        Lock-On 대시보드
      </h1>
      <p style={{ color: colors.textMuted, marginTop: spacing.md }}>
        분석 대시보드 — 후속 sub-goal 에서 본격 구현. vision.md §4 참조.
      </p>
    </main>
  );
}
