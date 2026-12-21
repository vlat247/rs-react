import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import '../styles.css';

function RootLayout() {
  return (
    <>
      <header>
        <nav>
          <Link to="/characters" search={{ page: 1 }}>
            Characters
          </Link>
          {' | '}
          <Link to="/about">About</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}

function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link to="/characters" search={{ page: 1 }}>
        Back to characters
      </Link>
    </div>
  );
}

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
});
