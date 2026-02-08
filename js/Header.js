export class Header {
  constructor() {
    this.MENU = document.querySelector(".header__menu");
    this.OPEN_BTN = document.querySelector(".header__open");
    // this.ACTIONS = this.MENU.querySelectorAll("a,button");

    this.init();
  }

  init() {
    this.on();
  }

  on() {
    // this.ACTIONS.forEach((action) => {
    //   action.addEventListener("click", () => {
    //     this.MENU.classList.remove("header__menu--active");
    //     this.OPEN_BTN.classList.remove("header__open--active");
    //   });
    // });

    this.OPEN_BTN.addEventListener("click", () => {
      this.MENU.classList.toggle("header__menu--active");
      this.OPEN_BTN.classList.toggle("header__open--active");
    });
  }
}
