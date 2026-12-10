import React, { lazy, Suspense, useEffect, useState } from 'react';
import type RequestQuoteModalType from './RequestQuoteModal';

type RequestQuoteModalProps = React.ComponentProps<typeof RequestQuoteModalType>;

// The quote modal pulls in Radix Dialog + Select (~30 kB gzipped), but nobody needs it
// until they click "اطلب عرض سعر". Keep it off the initial bundle and fetch it while the
// browser is idle after load, so it is already cached by the time anyone opens it.
const loadModal = () => import('./RequestQuoteModal');
const RequestQuoteModal = lazy(loadModal);

let prefetchScheduled = false;
const prefetchWhenIdle = () => {
  if (prefetchScheduled) return;
  prefetchScheduled = true;
  const prefetch = () => { void loadModal(); };
  if ('requestIdleCallback' in window) window.requestIdleCallback(prefetch, { timeout: 4000 });
  else setTimeout(prefetch, 2000);
};

const LazyRequestQuoteModal: React.FC<RequestQuoteModalProps> = (props) => {
  // Mount the real modal on first open and keep it mounted afterwards, so its
  // close animation and form state behave exactly as before.
  const [hasOpened, setHasOpened] = useState(props.isOpen);
  if (props.isOpen && !hasOpened) setHasOpened(true);

  useEffect(prefetchWhenIdle, []);

  if (!hasOpened) return null;
  return (
    <Suspense fallback={null}>
      <RequestQuoteModal {...props} />
    </Suspense>
  );
};

export default LazyRequestQuoteModal;
