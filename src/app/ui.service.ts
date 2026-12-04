import { Injectable } from '@angular/core';
import { Observable, auditTime, distinctUntilChanged, fromEvent, map, scan, startWith, timer } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UiService {
  private readonly scroll$ = fromEvent(window, 'scroll', { passive: true }).pipe(
    startWith(null),
    auditTime(16),
  );

  /** Page scroll progress from 0 to 100. */
  readonly progress$: Observable<number> = this.scroll$.pipe(
    map(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    }),
    distinctUntilChanged(),
  );

  /** Id of the section currently in view. */
  readonly activeSection$ = (ids: string[]): Observable<string> =>
    this.scroll$.pipe(
      map(() => {
        const line = window.scrollY + window.innerHeight * 0.4;
        let current = ids[0];
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= line) current = id;
        }
        return current;
      }),
      distinctUntilChanged(),
    );

  /** Whether the page has been scrolled away from the top. */
  readonly scrolled$: Observable<boolean> = this.scroll$.pipe(
    map(() => window.scrollY > 40),
    distinctUntilChanged(),
  );

  /** Typewriter effect cycling through the given words. */
  typewriter$(words: string[]): Observable<string> {
    return timer(0, 75).pipe(
      scan(
        (s) => {
          const word = words[s.i];
          if (s.pause > 0) return { ...s, pause: s.pause - 1 };
          if (!s.del) {
            const n = s.n + 1;
            return n === word.length ? { ...s, n, del: true, pause: 20 } : { ...s, n };
          }
          const n = s.n - 1;
          return n <= 0 ? { i: (s.i + 1) % words.length, n: 0, del: false, pause: 4 } : { ...s, n };
        },
        { i: 0, n: 0, del: false, pause: 0 },
      ),
      map((s) => words[s.i].slice(0, s.n)),
    );
  }
}
