import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CountrySearchInput } from '../../components/country-search-input/country-search-input';
import { CountryList } from '../../components/country-list/country-list';

@Component({
  selector: 'app-by-region-page',
  imports: [CountryList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './by-region-page.html',
})
export class ByRegionPage {}
