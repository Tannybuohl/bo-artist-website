import { createRoot } from 'react-dom/client';
import { HomePage } from './pages/HomePage';
import { MusicPage } from './pages/MusicPage';
import { AboutPage } from './pages/AboutPage';
import { ConnectPage } from './pages/ConnectPage';
import './index.css';

const rootElement = document.getElementById('root');
if (rootElement) {
  const page = rootElement.getAttribute('data-page');
  const root = createRoot(rootElement);

  switch (page) {
    case 'music':
      root.render(<MusicPage />);
      break;
    case 'about':
      root.render(<AboutPage />);
      break;
    case 'connect':
      root.render(<ConnectPage />);
      break;
    case 'home':
    default:
      root.render(<HomePage />);
      break;
  }
}
