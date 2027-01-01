import { Component, input, output, ElementRef, inject } from '@angular/core'
import { Icon, type Stop } from './primitives'

/** First stop is the hub. DOM and keyboard order never depend on geometry. */
@Component({
  selector: 'tr-network',
  imports: [Icon],
  template: `
    <nav [style.--rows]="rows" [attr.aria-label]="label()" [class.solo]="stops().length===1">
      <svg aria-hidden="true"><path/><path class="active"/></svg>
      @for(stop of stops(); track stop.id; let first=$first; let left=$odd) {
        <div [class.hub]="first" [class.left]="left">
          <button type="button" class="stn" [class.warn]="stop.attention"
            [attr.data-stop]="stop.id" (click)="choose.emit(stop.id)">
            <i aria-hidden="true">@if(stop.initial){ {{stop.initial}} } @else {<tr-icon [name]="stop.icon||'page'"/>}</i>
            <span><b>{{stop.label}}</b>@if(stop.detail){<small>{{stop.detail}}</small>}</span>
          </button>
          @if(first){<ng-content/>}
        </div>
      }
    </nav>`,
  styles: [`
    :host{display:block;container-type:inline-size}
    nav{display:grid;position:relative;isolation:isolate;align-items:center}
    svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}
    path{stroke:var(--i4);stroke-width:1.5;fill:none}
    .active{stroke:var(--wait);stroke-width:2}
    div{min-width:0}
    nav .stn{padding:8px 0;gap:14px;min-height:76px;overflow-wrap:anywhere}
    nav .stn i{height:48px;width:48px}
    nav .stn span{min-width:0}
    nav .stn b{font:300 1.5rem/1.15 Lato}
    nav .stn small{font-size:1rem;line-height:1.3;margin-top:4px}
    nav .hub i{font:400 1.5rem/1 Lato;background:var(--mark);border-color:var(--mark);color:var(--on)}
    nav .hub b{font-size:2rem}
    @container (min-width: 48rem){
      nav{grid-template-columns:1fr 1.15fr 1fr;column-gap:6%;}
      div{grid-column:3}
      .left{grid-column:1}
      .left button{flex-direction:row-reverse;text-align:right}
      .hub{grid-area:1 / 2 / span var(--rows);align-self:center;text-align:center}
      nav{grid-auto-rows:auto}
      nav .stn{min-height:104px}
      .hub button{flex-direction:column;text-align:center}
      .hub span{background:var(--base)}
      nav .hub i{width:80px;height:80px;font-size:2rem}
      nav .hub b{font-size:2.6rem}
      .solo .hub{grid-column:1/-1}
    }
  `],
})
export class Network {
  get rows(){return Math.max(1,Math.ceil((this.stops().length-1)/2))}
  label = input.required<string>()
  stops = input.required<Stop[]>()
  choose = output<string>()
  private host: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement
  private sizes = new ResizeObserver(() => this.draw())
  private changes = new MutationObserver(() => this.observe())

  ngAfterViewInit() {
    this.changes.observe(this.host, {childList:true, subtree:true, attributes:true, attributeFilter:['class']})
    this.observe()
  }
  ngOnDestroy() {
    this.changes.disconnect()
    this.sizes.disconnect()
  }
  private observe() {
    this.sizes.disconnect()
    this.sizes.observe(this.host)
    this.host.querySelectorAll('button').forEach(node=>this.sizes.observe(node))
    this.draw()
  }
  private draw() {
    const svg = this.host.querySelector('svg')!
    const origin = svg.getBoundingClientRect()
    const points = Array.from(this.host.querySelectorAll('button.stn'), node=>{
      const r=node.querySelector('i')!.getBoundingClientRect()
      return {x:r.left+r.width/2-origin.left,y:r.top+r.height/2-origin.top,active:node.classList.contains('warn')}
    })
    const [hub,...leaves]=points
    const lines=['','']
    for(const [index,p] of leaves.entries()){
      const dx=p.x-hub.x
      const bend=hub.x+dx*.48
      const start=Math.abs(dx)<1 ? points[index] : hub
      lines[Number(p.active)]+=Math.abs(dx)<1 ? `M${start.x} ${start.y}V${p.y}` :
        `M${hub.x} ${hub.y}H${bend}C${hub.x+dx*.85} ${hub.y} ${hub.x+dx*.65} ${p.y} ${p.x} ${p.y}`
    }
    svg.querySelectorAll('path').forEach((path,i)=>path.setAttribute('d',lines[i]))
  }
}
