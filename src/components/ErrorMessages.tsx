import type { PropsWithChildren } from 'react';

export default function ErrorMessages({ children }: PropsWithChildren) {
  return <div className="bg-red-500 text-white p-2 rounded-md">{children}</div>;
}
