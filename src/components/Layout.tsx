import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="wrap w-full max-w-[760px] relative z-1">
      {children}
    </div>
  );
}