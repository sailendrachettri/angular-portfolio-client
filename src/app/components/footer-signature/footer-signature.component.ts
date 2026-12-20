import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-footer-signature',
  imports: [],
  templateUrl: './footer-signature.component.html',
  styleUrl: './footer-signature.component.css',
})
export class FooterSignatureComponent implements AfterViewInit, OnDestroy {
  private ctx!: gsap.Context;
  @ViewChild('footerSignature')
  footerSignature!: ElementRef;

  ngAfterViewInit(): void {
    this.ctx = gsap.context(() => {
      const heading = this.footerSignature.nativeElement.querySelector(
        '.gsap-large-footer-heading',
      );

      const distance = (heading.scrollWidth - window.innerWidth)+1000;

      gsap.fromTo(
      heading,
      { x: 1700 },
      {
        x: -distance,

        scrollTrigger: {
          trigger: this.footerSignature.nativeElement,
          start: 'top 99%',
          toggleActions: 'play none none reverse',
          
          scrub: 5,
        },
      });
    }, this.footerSignature.nativeElement);
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
