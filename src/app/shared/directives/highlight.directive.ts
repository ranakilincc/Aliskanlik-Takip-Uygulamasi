import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective implements OnInit {
  @Input() appHighlight: string = '#f0f0f0';

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.el.nativeElement.style.borderLeft = `4px solid ${this.appHighlight}`;
    this.el.nativeElement.style.paddingLeft = '8px';
  }
}