import { Component, ElementRef, effect, input, output, model, viewChild } from '@angular/core'
import { Icon, type Stop } from './primitives'
export { Icon, type Stop } from './primitives'

@Component({selector:'tr-line',imports:[Icon],template:`
  <nav [attr.aria-label]="label()" [class]="compact()?'net':'lines'" [class.tight]="!compact() && stops().length>7">
    @for(stop of stops(); track stop.id; let first=$first; let last=$last) {
      <button [class]="compact()?'rt':'stn'" [class.first]="first" [class.end]="last"
        [class.me]="!!stop.initial" [class.new]="stop.add" [class.warn]="stop.attention"
        [class.on]="stop.current" [attr.aria-current]="stop.current?'page':null" (click)="choose.emit(stop.id)">
        <i aria-hidden="true">@if(stop.initial){ {{stop.initial}} } @else {<tr-icon [name]="stop.icon||'page'"/>}</i>
        <span><b>{{stop.label}}</b>@if(stop.detail){<small>{{stop.detail}}</small>}</span>
      </button>
    }
  </nav>`})
export class Line {
  label = input.required<string>()
  stops = input.required<Stop[]>()
  compact = input(false)
  choose = output<string>()
}

@Component({selector:'tr-composer',imports:[Icon],template:`
  <form class="foot" (submit)="$event.preventDefault(); submit()">
    <div class="col">
      <div class="hear"><tr-icon [name]="privateMode()?'lock':'chat'"/><span>{{audience()}}</span><div class="hear-actions"><ng-content/></div></div>
      <div class="ln">
        <textarea #box rows="1" [attr.aria-label]="audience()" [placeholder]="hint()" [value]="draft()"
          (input)="draft.set(box.value); resize(box)" (keydown)="key($event)"></textarea>
        <button class="send" aria-label="Send" [disabled]="disabled()||!draft().trim()" [class.ready]="!disabled() && draft().trim()"><tr-icon name="on"/></button>
      </div>
    </div>
  </form>`})
export class Composer {
  private readonly box = viewChild<ElementRef<HTMLTextAreaElement>>('box')
  audience = input.required<string>()
  hint = input('Write a message')
  privateMode = input(true)
  disabled = input(false)
  draft = model('')
  send = output<string>()
  constructor() {
    effect(() => {
      this.draft()
      const box = this.box()?.nativeElement
      if (box) requestAnimationFrame(() => { if (box.isConnected) this.resize(box) })
    })
  }
  resize(box:HTMLTextAreaElement) {
    box.style.height='auto'
    box.style.height=box.scrollHeight+'px'
  }
  key(event:KeyboardEvent) {
    if(event.key==='Enter' && !event.isComposing && !event.shiftKey && !matchMedia('(pointer:coarse)').matches) {
      event.preventDefault()
      this.submit()
    }
  }
  submit(){
    if(!this.disabled() && this.draft().trim()) this.send.emit(this.draft())
  }
}

@Component({selector:'tr-panel',template:`
  <header class="hd"><div><h2>{{heading()}}</h2><p>{{detail()}}</p></div><div class="tools"><ng-content select="[tools]"/></div></header>
  <div class="in"><div class="bd"><ng-content/></div></div>
  <ng-content select="tr-composer"/>`,host:{class:'pn'}})
export class Panel {
  heading=input.required<string>()
  detail=input('')
}

export { Network } from './network'
