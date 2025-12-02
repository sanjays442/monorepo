import React from 'react';
import { Header } from '@ui';
import type { ApiResponse } from '@shared';

type HelloResponse =
  | ApiResponse<{ message: string }>
  | { message: string; timestamp?: string };

async function getHello(): Promise<HelloResponse> {
  const res = await fetch('http://localhost:3333/api/hello', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to fetch API');
  }
  return res.json();
}

export default async function Page() {
  const data = await getHello();

  const message = 'data' in data ? data.data.message : data.message;
  const timestamp = data.timestamp;

  return (
    <main style={{ padding: 24 }}>
      <Header title="Next + Nest Monorepo Demo" />
      <h1>Welcome to Next + Nest monorepo</h1>
      <p>
        API says: <strong>{message}</strong>
      </p>
      {timestamp && (
        <p>
          Timestamp: <code>{timestamp}</code>
        </p>
      )}
    </main>
  );
}
