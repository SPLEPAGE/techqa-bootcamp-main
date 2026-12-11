import { type Locator, type Page } from '@playwright/test';

export class BasketPage {
  private readonly page: Page;
  readonly basketLine: Locator;
  readonly lineTitle: Locator;
  readonly lineQuantity: Locator;
  readonly lineTotal: Locator;
  readonly basketTotal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.basketLine = page.getByTestId('basket-line');
    this.lineTitle = page.getByTestId('line-title');
    this.lineQuantity = page.getByTestId('line-quantity');
    this.lineTotal = page.getByTestId('line-total');
    this.basketTotal = page.getByTestId('basket-total');
  }
}