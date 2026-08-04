export function Footer() {
  return (
    <footer className="bg-[var(--color-navy-deep)] text-white py-8 mt-auto">
      <div className="container-page text-center">
        © {new Date().getFullYear()} ACMA — All rights reserved.
      </div>
    </footer>
  );
}
