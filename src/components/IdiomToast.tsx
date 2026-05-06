import type { Idiom } from '../data/idioms';
import { PinyinText } from './PinyinText';

interface IdiomToastProps {
  idiom: Idiom | null;
  onClose: () => void;
}

export const IdiomToast: React.FC<IdiomToastProps> = ({ idiom, onClose }) => {
  if (!idiom) return null;

  return (
    <div className="idiom-toast">
      <button className="toast-close-btn" onClick={onClose}>×</button>
      <div className="toast-content">
        <h3 className="toast-word">{idiom.word}</h3>
        <p className="toast-pinyin">{idiom.pinyin}</p>
        <div className="toast-meaning">
          <PinyinText text={idiom.meaning} />
        </div>
      </div>
    </div>
  );
};
