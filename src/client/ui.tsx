import { useEffect, useRef, type ReactNode } from 'react';
import type { EvidenceView } from '../shared/api';
import { Icon } from './art/Icon';

export const caseNo = (n: number) => `Case #${String(n).padStart(3, '0')}`;

export const Stars = ({ n }: { n: number }) => (
  <span className="difficulty" role="img" aria-label={`Difficulty ${n} of 3`}>
    {[1, 2, 3].map((i) => (
      <i key={i} data-on={i <= n} />
    ))}
  </span>
);

/** Bottom sheet built on <dialog> so focus trapping and Escape come from the platform. */
export const Sheet = ({
  title,
  kicker,
  onClose,
  children,
}: {
  title: string;
  kicker?: string;
  onClose: () => void;
  children: ReactNode;
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    const from = document.activeElement;
    if (d && !d.open) d.showModal();
    // Hand focus back to whatever opened the sheet.
    return () => {
      if (
        from instanceof HTMLElement &&
        from.isConnected &&
        from !== document.body
      )
        from.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="sheet-paper">
        <header>
          <div>
            {kicker && <p className="kicker">{kicker}</p>}
            <h2>{title}</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <Icon name="close" />
          </button>
        </header>
        <div className="sheet-body">{children}</div>
      </div>
    </dialog>
  );
};

export const exhibit = (e: { no: number }) =>
  `Exhibit ${String(e.no).padStart(2, '0')}`;

export const EvidenceCard = ({
  e,
  onClick,
  selected,
  hint,
  showNew = false,
}: {
  e: EvidenceView;
  onClick: () => void;
  selected?: boolean;
  hint?: string;
  showNew?: boolean;
}) => (
  <button
    className="card"
    data-kind={e.kind}
    data-filed={showNew || undefined}
    aria-pressed={selected}
    onClick={onClick}
  >
    <span className="card-no">
      <Icon name={e.kind} size={16} />
      {exhibit(e)}
    </span>
    <strong>{e.title}</strong>
    {hint && <span className="card-hint">{hint}</span>}
    <span className="card-tags">
      {showNew && <em className="tag new">New</em>}
      {e.pinned && <em className="tag">Pinned</em>}
      {e.bonus && <em className="tag bonus">Bonus</em>}
    </span>
  </button>
);

export const Empty = ({ children }: { children: ReactNode }) => (
  <p className="empty">{children}</p>
);
