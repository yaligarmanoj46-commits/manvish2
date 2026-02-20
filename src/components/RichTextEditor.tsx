import { useRef, useState, useCallback, useEffect } from 'react';
import { Bold, Underline } from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

const RichTextEditor = ({ value, onChange, placeholder }: RichTextEditorProps) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isEmpty, setIsEmpty] = useState(!value);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current && editorRef.current) {
      editorRef.current.innerHTML = value;
      setIsEmpty(!value);
      isInitialMount.current = false;
    }
  }, [value]);

  const exec = useCallback((command: string) => {
    document.execCommand(command, false);
    editorRef.current?.focus();
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }, [onChange]);

  const handleInput = useCallback(() => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      onChange(html);
      setIsEmpty(!editorRef.current.textContent?.trim());
    }
  }, [onChange]);

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <div className="flex gap-1 border-b border-border bg-secondary p-2">
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec('bold')}
          className="rounded p-1.5 transition-colors hover:bg-accent"
          title="Bold"
        >
          <Bold size={16} />
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec('underline')}
          className="rounded p-1.5 transition-colors hover:bg-accent"
          title="Underline"
        >
          <Underline size={16} />
        </button>
      </div>
      <div className="relative">
        {isEmpty && (
          <div className="pointer-events-none absolute left-4 top-3 text-muted-foreground text-sm">
            {placeholder || 'Paste your novel text here...'}
          </div>
        )}
        <div
          ref={editorRef}
          contentEditable
          dir="ltr"
          style={{ direction: 'ltr', textAlign: 'left' }}
          className="min-h-[200px] p-4 text-sm font-reading leading-relaxed outline-none"
          onInput={handleInput}
          suppressContentEditableWarning
        />
      </div>
    </div>
  );
};

export default RichTextEditor;
