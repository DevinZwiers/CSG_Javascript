class Speler {
    constructor() {
    this.x = 400;
    this.y = 400;
    this.snelheid = 3;
    }

    beweeg() {
        if (keyIsDown(LEFT_ARROW)) {
            this.x -= this.snelheid; 
        }
        if (keyIsDown(RIGHT_ARROW)) {
            this.x += this.snelheid; 
        }
        if (keyIsDown(UP_ARROW)) {
            this.y -= this.snelheid; 
        }
        if (keyIsDown(DOWN_ARROW)) {
            this.y += this.snelheid; 
        }

        this.x = constrain(this.x, 13, 987);
        this.y = constrain(this.y, 27, 737);
    }

    

    teken() {
        fill('white');
        circle(this.x, this.y, 25); 
    }

}