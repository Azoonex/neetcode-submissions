class MinStack {
    stack: { val: number; min: number }[] = [];
  constructor() {}

  /**
   * @param {number} val
   * @return {void}
   */
  push(val: number): void {
    const min = this.stack.length === 0 ? val : Math.min(val, this.stack[this.stack.length - 1].min);
    this.stack.push({ val, min });
  }

  /**
   * @return {void}
   */
  pop(): void {
    if (this.stack.length > 0) {
      this.stack.pop();
    }
  }

  /**
   * @return {number}
   */
  top(): number {
    return this.stack[this.stack.length - 1].val  ;
  }

  /**
   * @return {number}
   */
  getMin(): number {
    return this.stack[this.stack.length - 1].min;
  }
}
