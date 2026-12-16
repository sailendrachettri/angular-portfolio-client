import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  featherCommand,
  featherSliders,
  featherWind,
} from '@ng-icons/feather-icons';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LargeHeadingWrapperComponent } from 'src/utilities/large-heading-wrapper/large-heading-wrapper.component';
import { SmallHeadingWrapperComponent } from 'src/utilities/small-heading-wrapper/small-heading-wrapper.component';
gsap.registerPlugin(ScrollTrigger)

@Component({
  selector: 'app-services',
  imports: [NgIcon, SmallHeadingWrapperComponent, LargeHeadingWrapperComponent],
  viewProviders: [
    provideIcons({
      featherWind,
      featherSliders,
      featherCommand,
    }),
  ],

  templateUrl: './services.component.html',
})
export class ServicesComponent implements AfterViewInit,OnDestroy {
  @ViewChild('servicesSection')
  servicesSection!: ElementRef
  private ctx! : gsap.Context;

  ngAfterViewInit(): void {
    
    this.ctx = gsap.context(()=>{
      // const cardTimeline = gsap.timeline();

      gsap.from('.gsap-card', {
        y: 50,
        stagger: 0.3,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        
        scrollTrigger : {
          trigger: '.gsap-card-container',
          start: "top 90%",
          toggleActions: "play none none reverse"
        }
      })
    }, this.servicesSection.nativeElement)
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
