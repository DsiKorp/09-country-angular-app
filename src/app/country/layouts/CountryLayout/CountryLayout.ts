import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopMenu } from '../../components/top-menu/top-menu';

@Component({
  selector: 'app-country-layout',
  imports: [RouterOutlet, TopMenu],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './CountryLayout.html',
})
export class CountryLayout {}
