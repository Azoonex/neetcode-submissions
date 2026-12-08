class MinStack {
      private minStack: number[] = [];
  private stack: number[] = [];
  constructor() {}

  /**
   * @param {number} val
   * @return {void}
   */
  push(val: number): void {
    if (this.stack.length === 0) {
      this.stack.push(val);
      return;
    }

    this.stack.push(val);
    if (this.minStack.length - 1 < val) {
      this.minStack.push(val);
    }
    console.log(this.minStack);
  }

  /**
   * @return {void}
   */
  pop(): void {
    if (this.stack.length === 0) return;
    const remove = this.stack.pop();

    if (remove === this.minStack[this.minStack.length - 1]) {
      this.stack.pop();
    }
  }

  /**
   * @return {number}
   */
  top(): number {
    return this.stack[this.stack.length - 1];
  }

  /**
   * @return {number}
   */
  getMin(): number {
    return this.stack[0];
  }
}
