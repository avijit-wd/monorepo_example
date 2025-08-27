import * as React from 'react';
import NxWelcome from './nx-welcome';
import { Link, Route, Routes } from 'react-router-dom';
import MyPage from '../pages/MyPage';
import '../styles.css';
import { MyTestMonorepoLogger } from '@my-test-monorepo/logger';

const Shop = React.lazy(() => import('shop/Module'));

export function App() {
  return (
    <React.Suspense fallback={null}>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/shop">Shop</Link>
        </li>
        <li>
          <Link to="/cart">Cart</Link>
        </li>
      </ul>
      <MyTestMonorepoLogger />
      <MyPage />
      <Routes>
        <Route path="/" element={<NxWelcome title="host" />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>
    </React.Suspense>
  );
}

export default App;
