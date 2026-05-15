class Duration { 

  constructor(seconds) { 
       // YOUR CODE 
       this._totalSeconds = seconds;
  } 
 
  /** 
     * Creates a new Duration from a number of minutes and seconds. 
     * @param {number} [minutes=0] - The number of minutes. 
     * @param {number} [seconds=0] - The number of seconds. 
     * @returns {Duration} A new Duration instance. 
     */ 
  static fromMinutesAndSeconds(minutes = 0, seconds = 0) { 
       // YOUR CODE
        return new Duration(minutes * 60 + seconds);

  } 
  toString(){
    const minutes = Math.floor(this._totalSeconds / 60);
    const seconds = this._totalSeconds % 60;
    return minutes + "m " + seconds + "s";
  }
  plus (other) {
    return new Duration(this._totalSeconds + other._totalSeconds);
  }
  minus (other) {
    return new Duration(this._totalSeconds - other._totalSeconds);
  }
}
export default Duration;