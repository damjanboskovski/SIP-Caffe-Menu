import { Component, OnInit, OnDestroy, Renderer2, ElementRef } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-snow',
  standalone: true,
  imports: [TranslateModule],
  templateUrl: './snow.component.html',
  styleUrl: './snow.component.scss'
})
export class SnowComponent implements OnInit, OnDestroy {
  snowflakeCollection = ['❄', '❅', '❆'];
  particles = 35;

  santaHit = false;
  private hitTimeout: any;

  constructor(private renderer: Renderer2, public el: ElementRef) {}

  ngOnInit(): void {
    this.createParticle();
  }

  onSantaClick(): void {
    this.santaHit = true;
    clearTimeout(this.hitTimeout);

    this.hitTimeout = setTimeout(() => {
      this.santaHit = false;
    }, 3000);
  }

  createParticle(): void {
    for (let i = 0; i < this.particles; i++) {
      const randomFlake = this.snowflakeCollection[Math.floor(Math.random() * this.snowflakeCollection.length)];
      const leftPosition = this.randomMinMax(0, 100);

      const span = this.renderer.createElement('span');
      const text = this.renderer.createText(randomFlake);

      this.renderer.appendChild(span, text);
      this.renderer.addClass(span, 'snowflake');

      this.renderer.setStyle(span, 'left', `${leftPosition}%`);

      const fallDuration = this.randomMinMax(8.0, 16.0) + 's';
      const swayDuration = this.randomMinMax(3.0, 6.0) + 's';
      this.renderer.setStyle(span, 'animation-duration', `${fallDuration}, ${swayDuration}`);

      const delay = this.randomMinMax(0, 10.0) + 's';
      this.renderer.setStyle(span, 'animation-delay', `${delay}, 0s`);

      const fontSize = this.randomMinMax(0.8, 1.6) + 'rem';
      const opacity = this.randomMinMax(0.4, 0.95).toString();
      this.renderer.setStyle(span, 'font-size', fontSize);
      this.renderer.setStyle(span, 'opacity', opacity);

      this.renderer.appendChild(this.el.nativeElement, span);
    }
  }

  randomMinMax(min: number, max: number): number {
    return Math.random() * (max - min) + min;
  }

  ngOnDestroy(): void {
    clearTimeout(this.hitTimeout);
  }
}
