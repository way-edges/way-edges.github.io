export default function Footer() {
  return (
    <footer className="h-[100px] bg-[var(--nav-background)] flex justify-center items-center shadow-t-lg z-50">
      <p className="text-center text-sm text-muted-foreground px-3">
        Way-Edges · Hidden widgets on the edges of your screen ·{' '}
        <a className="hover:text-[color:var(--link-hover)] underline" href="https://github.com/way-edges/way-edges">
          GitHub
        </a>
      </p>
    </footer>
  )
}
