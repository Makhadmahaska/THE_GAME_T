import { PropsWithChildren } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { User } from '../types';

type LayoutProps = PropsWithChildren<{
  onUserSelected: (user: User) => void;
}>;

export function Layout({ onUserSelected, children }: LayoutProps) {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <Header onUserSelected={onUserSelected} />
        <main>{children}</main>
      </div>
    </div>
  );
}
