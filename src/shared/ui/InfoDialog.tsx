import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export interface DialogContent {
  title: string;
  text: string;
}

export function InfoDialog({ content, close }: { content: DialogContent; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={close}
      aria-labelledby="dialog-title"
      className="m-auto w-96 max-w-[90vw] rounded-xl p-6 backdrop:bg-black/50"
    >
      <button
        aria-label="Close dialog"
        className="absolute top-3 right-3"
        onClick={() => ref.current?.close()}
      >
        <X size={20} />
      </button>
      <h2 id="dialog-title" className="pr-6 text-xl font-semibold">
        {content.title}
      </h2>
      <p className="my-4">{content.text}</p>
      <button className="outline-button" onClick={() => ref.current?.close()}>
        Back to builder
      </button>
    </dialog>
  );
}
