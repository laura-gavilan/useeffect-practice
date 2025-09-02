import './App.css'
import { AutoRefreshingClock } from './components/AutoRefreshingClock/AutoRefreshingClock';
import { CounterPreview } from './components/CounterPreview/CounterPreview';
import { ProductsOnMount } from './components/ProductsOnMount/ProductsOnMount';
import { ResponsiveLabel } from './components/ResponsiveLabel/ResponsiveLabel';
import { WelcomeMessage } from './components/WelcomeMessage/WelcomeMessage';
import { LocalProductSearch } from './components/LocalProductSearch/LocalProductSearch';
import { CartSummary } from './components/CartSummary/CartSummary';
import { WindowFocusStatus } from './components/WindowFocusStatus/WindowFocusStatus';
import { ScrollToTopButton } from './components/ScrollToTopButton/ScrollToTopButton';
import { MousePositionTracker } from './components/MousePositionTracker/MousePositionTracker';
import { LocalStorageSync } from './components/LocalStorageSync/LocalStorageSync';
import { DocumentTitleUpdater } from './components/DocumentTitleUpdater/DocumentTitleUpdater';

export const App = () => {

  return (
    <>
    
      <WelcomeMessage />

      <CounterPreview />
{/* 
      <AutoRefreshingClock /> */}

      <ResponsiveLabel />

      <ProductsOnMount />

      <LocalProductSearch />

      <CartSummary />

      <WindowFocusStatus />

      <ScrollToTopButton />

      <MousePositionTracker />

      <LocalStorageSync />

      <DocumentTitleUpdater />
      
      </>
  )
};


