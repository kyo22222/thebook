import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, ViewEncapsulation } from "@angular/core";

import Swiper from 'swiper';
import { Navigation, Scrollbar, Virtual } from 'swiper/modules';
import { SwiperOptions } from 'swiper/types';

@Component({
  selector: 'experience',
  templateUrl: './app.pagetwo.html',
  styleUrls: ['app.pagetwo.css', '../../node_modules/swiper/swiper-bundle.css'],
  encapsulation: ViewEncapsulation.None,
  standalone: false
})
export class experience_compo implements AfterViewInit, OnDestroy {
  @ViewChild('swiper') swiperRef!: ElementRef<HTMLElement>;
  private swiperInstance?: Swiper;

  config: SwiperOptions = {
    modules: [Virtual, Navigation, Scrollbar],
    slidesPerView: 1.2,
    spaceBetween: 10,
    autoHeight: false,
    scrollbar: { el: '.swiper-scrollbar', draggable: true },
    breakpoints: {
      1199: {
        slidesPerView: 2.5,
      }
    },
  };

  ngAfterViewInit(): void {
    this.swiperInstance = new Swiper(this.swiperRef.nativeElement, this.config);
  }

  ngOnDestroy(): void {
    this.swiperInstance?.destroy(true, true);
  }
}
