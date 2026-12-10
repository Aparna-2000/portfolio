import { getResponse } from 'msw';
import { handlers } from './handlers';

/**
 * Answers API calls inside the page for the hosted demo. It needs no service worker,
 * so it cannot be stopped by the browser while the tab is idle or in the background.
 */
export function installDemoApi() {
  const networkFetch = window.fetch.bind(window);

  window.fetch = async (input, init) => {
    const request = new Request(input, init);
    const mocked = await getResponse(handlers, request.clone());
    return mocked ?? networkFetch(request);
  };
}
