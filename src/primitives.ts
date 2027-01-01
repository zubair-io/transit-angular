import { Component, input } from '@angular/core'
import { paths } from './icons'

@Component({selector:'tr-icon',host:{'aria-hidden':'true'},template:
  `<svg class="g" viewBox="0 0 24 24"><path [attr.d]="icons[name()] || icons['page']"/></svg>`})
export class Icon {
  readonly name = input.required<string>()
  readonly icons = paths
}

export interface Stop {
  id:string
  label:string
  detail?:string
  icon?:string
  attention?:boolean
  current?:boolean
  initial?:string
  add?:boolean
}
