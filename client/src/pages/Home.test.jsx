
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';

describe('Home Page', () => {
    it('displays the portfolio welcome heading and Learn More link', () => {
        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        expect(
            screen.getByRole('heading', {
                name: 'Welcome to My Portfolio'
            })
        ).toBeInTheDocument();

        expect(
            screen.getByRole('link', {
                name: 'Learn More About Me'
            })
        ).toBeInTheDocument();
    });
});
