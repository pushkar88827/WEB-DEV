const student = {
  name: "aman",
  marks: 95,
  prop: this,

  getName: function () {
    console.log(this);
    return this.name;
  },

  getMarks: () => {
    console.log(this); // Uses `this` from the surrounding scope
    return this.marks;
  },

  getInfo1: function () {
    setTimeout(() => {
      console.log(this); // The arrow keeps `this` from getInfo1
    }, 2000);
  },

  getInfo2: function () {
    setTimeout(function () {
      console.log(this); // In a browser, usually the global object (or undefined in strict mode)
    }, 2000);
  }
};