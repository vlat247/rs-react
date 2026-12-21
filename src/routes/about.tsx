import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/about')({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <h1>About</h1>
      <p>Hi! I&apos;m Vlad, a university student interested in frontend</p>

      <p>
        Currently learning React through{' '}
        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noreferrer">
          RS School React Course
        </a>
        .
      </p>

      <Link to="/characters" search={{ page: 1 }}>
        Explore characters
      </Link>
    </div>
  );
}
