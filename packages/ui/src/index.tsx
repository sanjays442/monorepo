import React from 'react';

export const Button = ({ children }: { children: React.ReactNode }) => {
  return (
    <button style={{ padding: '8px 12px', borderRadius: 6 }}>{children}</button>
  );
};

export const Header = ({ title }: { title: string }) => {
  return (
    <header style={{ padding: '12px 16px', borderBottom: '1px solid #e5e7eb' }}>
      <h1 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{title}</h1>
    </header>
  );
};

export default Button;
