export default function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Nirbhay Kumar. Built with passion.
        </p>
      </div>
    </footer>
  );
}
