export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted text-muted-foreground mt-12 border-t border-border">
      <div className="container mx-auto px-4 py-6 text-center">
        <p className="text-sm">© {currentYear} Todo List App. All rights reserved.</p>
        <p className="text-xs mt-2 opacity-75">Keep track of your tasks and stay on top of your goals.</p>
      </div>
    </footer>
  )
}
