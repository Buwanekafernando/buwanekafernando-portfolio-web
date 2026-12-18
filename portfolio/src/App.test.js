import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('tech-stack-icons', () => () => <span data-testid="stack-icon" />, { virtual: true });

jest.mock('framer-motion', () => {
  const React = require('react');
  const element = (tag) => ({ children, initial, animate, transition, whileInView, viewport, ...props }) =>
    React.createElement(tag, props, children);

  return { motion: { div: element('div'), section: element('section') } };
});

jest.mock('react-router-dom', () => ({
  BrowserRouter: ({ children }) => children,
  Routes: ({ children }) => children,
  Route: ({ path, element }) => path === '/' ? element : null,
  NavLink: ({ children, ...props }) => <a {...props}>{children}</a>,
}), { virtual: true });

test('renders the updated professional portfolio', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /Buwaneka Fernando/i })).toBeInTheDocument();
  expect(screen.getAllByText(/Data Engineering.*AI\/ML.*Cloud Development/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/Intern - Data and AI/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/NeuroMark Agentic AI Framework/i)).toBeInTheDocument();
});
