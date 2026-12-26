// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders GherkinGujiya title', () => {
    render(<App />);
    const titleElement = screen.getByText(/GherkinGujiya/i);
    expect(titleElement).toBeInTheDocument();
});
