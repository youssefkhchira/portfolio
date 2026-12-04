import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';
import { Subject, Subscription, filter, first } from 'rxjs';

/** Adds the "in" class once the element scrolls into view. */
@Directive({ selector: '[appReveal]', host: { class: 'reveal' } })
export class RevealDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly visible$ = new Subject<boolean>();
  private observer?: IntersectionObserver;
  private sub?: Subscription;

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      ([entry]) => this.visible$.next(entry.isIntersecting),
      { threshold: 0.15 },
    );
    this.observer.observe(this.el.nativeElement);
    this.sub = this.visible$
      .pipe(filter(Boolean), first())
      .subscribe(() => {
        this.el.nativeElement.classList.add('in');
        this.observer?.disconnect();
      });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.sub?.unsubscribe();
  }
}
