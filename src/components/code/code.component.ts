import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  model,
  input,
  signal,
  ElementRef,
  inject,
  viewChild,
  effect,
  OnDestroy,
  AfterViewInit,
  NgZone
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

export interface HighlightRule {
  pattern: string;
  flags?: string;
  cls: string;
}

@Component({
  selector: 'crsx-code',
  templateUrl: './code.component.html',
  styleUrls: ['./code.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CommonModule],
})
export class CodeComponent implements AfterViewInit, OnDestroy {
  // FIX: Add explicit DomSanitizer type to fix type inference issue.
  private sanitizer: DomSanitizer = inject(DomSanitizer);
  private ngZone = inject(NgZone);
  
  textareaRef = viewChild.required<ElementRef<HTMLTextAreaElement>>('textarea');
  highlightRef = viewChild.required<ElementRef<HTMLElement>>('highlight');

  code = model<string>('');
  
  placeholder = input<string>('');
  showLineNumbers = input<boolean>(true);
  highlightDebounce = input<number>(50);
  tabSize = input<number>(2);
  highlightRules = input<HighlightRule[] | null>(null);
  disabled = input<boolean>(false);
  readonly = input<boolean>(false);
  fontSize = input<string>();
  fontFamily = input<string>();
  padding = input<string>();

  highlightedHtmlSafe = signal<SafeHtml>('');
  lineNumbers = signal<string[]>(['1']);

  private readonly defaultRules: HighlightRule[] = [
    // Comments
    { pattern: "//.*", flags: 'g', cls: 'token-comment' },
    { pattern: "/\\*[\\s\\S]*?\\*/", flags: 'g', cls: 'token-comment' },
    // Strings, including template literals
    { pattern: '"(?:[^"\\\\]|\\\\.)*"|\'(?:[^\'\\\\]|\\\\.)*\'|`(?:[^`\\\\]|\\\\.)*`', flags: 'g', cls: 'token-string' },
    // HTML Tags
    { pattern: "(<\/?[a-zA-Z0-9\\-]+)", flags: 'g', cls: 'token-tag' },
    // Decorators
    { pattern: "@[a-zA-Z_][\\w]*", flags: 'g', cls: 'token-decorator' },
    // Keywords
    { pattern: "\\b(?:const|let|var|function|return|if|else|for|while|switch|case|break|new|class|extends|import|from|export|default|try|catch|finally|throw|await|async|signal|computed|input|output|model|effect|inject|viewChild|contentChildren|ChangeDetectionStrategy|Component|Injectable|NgModule|@if|@for|@switch|@case|@let|of|in|type|interface|public|private|protected|get|set|void)\\b", flags: 'g', cls: 'token-keyword' },
    // Function calls
    { pattern: "\\b([a-zA-Z_][\\w]*)(?=\\()", flags: 'g', cls: 'token-function' },
    // Class names / Types (PascalCase)
    { pattern: "\\b[A-Z][a-zA-Z0-9]+\\b", flags: 'g', cls: 'token-type' },
    // HTML Attributes
    { pattern: "\\s([a-zA-Z0-9\\-\\[\\]\\(\\)]+)=", flags: 'g', cls: 'token-attribute' },
    // Literals (numbers, booleans, null)
    { pattern: "\\b(?:\\d+(?:\\.\\d+)?|true|false|null)\\b", flags: 'g', cls: 'token-literal' },
    // Punctuation
    { pattern: '([{}()\\[\\].,;:+\\-*\\/%=<>!?|&^~])', flags: 'g', cls: 'token-punctuation' },
  ];

  private highlightSubject = new Subject<string>();
  private sub = this.highlightSubject.pipe(debounceTime(this.highlightDebounce())).subscribe((v) => {
      this.highlightedHtmlSafe.set(this.sanitizer.bypassSecurityTrustHtml(this.buildHighlightedHtml(v)));
      this.syncScroll();
  });

  constructor() {
    effect(() => {
      const currentCode = this.code();
      this.scheduleHighlight(currentCode);
      this.lineNumbers.set((currentCode || '').split('\n'));
    });
  }
  
  ngAfterViewInit(): void {
    const ta = this.textareaRef().nativeElement;
    ta.addEventListener('scroll', this.syncScrollBound, { passive: true });
    window.addEventListener('resize', this.syncScrollBound);
    this.scheduleHighlight(this.code() || this.placeholder() || '');
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    const ta = this.textareaRef()?.nativeElement;
    if (ta) ta.removeEventListener('scroll', this.syncScrollBound);
    window.removeEventListener('resize', this.syncScrollBound);
  }

  private syncScrollBound = this.syncScroll.bind(this);

  onInput(e: Event) {
    const value = (e.target as HTMLTextAreaElement).value;
    this.code.set(value);
  }

  onKeyDown(e: KeyboardEvent) {
    if (this.disabled() || this.readonly()) return;
    const ta = this.textareaRef().nativeElement;

    if (e.key === 'Tab') {
      e.preventDefault();
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const tabString = ' '.repeat(this.tabSize());
      const newValue = this.code().substring(0, start) + tabString + this.code().substring(end);
      this.updateValueAndSelection(newValue, start + tabString.length);
      return;
    }

    const pairs: { [k: string]: string } = { '"': '"', "'": "'", '`': '`', '(': ')', '[': ']', '{': '}' };
    if (pairs[e.key] && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const close = pairs[e.key];
      const newValue = this.code().substring(0, start) + e.key + close + this.code().substring(end);
      this.updateValueAndSelection(newValue, start + 1);
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const lineStart = this.code().lastIndexOf('\n', start - 1) + 1;
      const indentMatch = this.code().substring(lineStart, start).match(/^[ \t]*/);
      const currentIndent = indentMatch ? indentMatch[0] : '';
      let extra = '';
      if (this.code()[start - 1] === '{' && this.code()[end] === '}') {
        extra = ' '.repeat(this.tabSize()) + '\n' + currentIndent;
      } else if (this.code()[start - 1] === '{') {
        extra = ' '.repeat(this.tabSize());
      }
      
      const newValue = this.code().substring(0, start) + '\n' + currentIndent + extra + this.code().substring(end);
      const caretPos = start + 1 + currentIndent.length + (extra.includes('\n') ? this.tabSize() : extra.length);
      this.updateValueAndSelection(newValue, caretPos);
    }
  }

  private syncScroll() {
    this.ngZone.runOutsideAngular(() => {
        const ta = this.textareaRef()?.nativeElement;
        const pre = this.highlightRef()?.nativeElement;
        if (!ta || !pre) return;
        pre.scrollTop = ta.scrollTop;
        pre.scrollLeft = ta.scrollLeft;
    });
  }

  private updateValueAndSelection(newValue: string, caretPos: number) {
    this.code.set(newValue);

    this.ngZone.runOutsideAngular(() => {
      requestAnimationFrame(() => {
        const ta = this.textareaRef().nativeElement;
        ta.selectionStart = ta.selectionEnd = caretPos;
        this.syncScroll();
      });
    });
  }

  private scheduleHighlight(v: string) {
    this.highlightSubject.next(v);
  }

  private buildHighlightedHtml(text: string): string {
    if (text === null || text === undefined) return '';

    const rules = this.highlightRules() ?? this.defaultRules;
    const marks: (string | null)[] = new Array(text.length).fill(null);

    for (const r of rules) {
      const flags = (r.flags ? r.flags : '') + (r.flags && r.flags.indexOf('g') >= 0 ? '' : 'g');
      const re = new RegExp(r.pattern, flags);
      let m: RegExpExecArray | null;
      while ((m = re.exec(text)) !== null) {
        const start = m.index;
        const end = start + m[0].length;
        for (let i = start; i < end && i < marks.length; i++) {
          if (marks[i] === null) marks[i] = r.cls;
        }
        if (re.lastIndex === m.index) re.lastIndex++;
      }
    }

    const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    let out = '';
    let i = 0;
    while (i < text.length) {
      const cls = marks[i];
      let j = i + 1;
      while (j < text.length && marks[j] === cls) j++;
      const chunk = escapeHtml(text.slice(i, j));
      if (cls === null) {
        out += chunk;
      } else {
        out += `<span class="${cls}">${chunk}</span>`;
      }
      i = j;
    }

    if (text.endsWith('\n')) out += '\n';

    return out || '&nbsp;';
  }
}
