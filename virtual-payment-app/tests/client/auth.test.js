import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AuthForm from '../../src/components/AuthForm';

describe('AuthForm Component', () => {
    test('renders registration form', () => {
        render(<AuthForm isLogin={false} />);
        expect(screen.getByLabelText(/firstname/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/lastname/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/number/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/address/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
    });

    test('renders login form', () => {
        render(<AuthForm isLogin={true} />);
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    });

    test('submits registration form', () => {
        const handleSubmit = jest.fn();
        render(<AuthForm isLogin={false} onSubmit={handleSubmit} />);
        
        fireEvent.change(screen.getByLabelText(/firstname/i), { target: { value: 'John' } });
        fireEvent.change(screen.getByLabelText(/lastname/i), { target: { value: 'Doe' } });
        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john.doe@example.com' } });
        fireEvent.change(screen.getByLabelText(/number/i), { target: { value: '1234567890' } });
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } });
        fireEvent.change(screen.getByLabelText(/address/i), { target: { value: '123 Main St' } });
        
        fireEvent.click(screen.getByRole('button', { name: /register/i }));
        
        expect(handleSubmit).toHaveBeenCalledWith({
            firstname: 'John',
            lastname: 'Doe',
            email: 'john.doe@example.com',
            number: '1234567890',
            password: 'password123',
            address: '123 Main St'
        });
    });

    test('submits login form', () => {
        const handleSubmit = jest.fn();
        render(<AuthForm isLogin={true} onSubmit={handleSubmit} />);
        
        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john.doe@example.com' } });
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } });
        
        fireEvent.click(screen.getByRole('button', { name: /login/i }));
        
        expect(handleSubmit).toHaveBeenCalledWith({
            email: 'john.doe@example.com',
            password: 'password123'
        });
    });
});