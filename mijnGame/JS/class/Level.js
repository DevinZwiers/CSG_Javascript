class Level {
    constructor() {
        this.welkLevel = 1;
        this.celGrootte = 72;
        this.aantalkolommen = 10;
        this.aantalrijen = 9;
        this.snelheid = 15;
        this.doelscore = 500;
        this.tijd = 60;
    }

    start() {
        raster.celGrootte = this.celGrootte;
        raster.aantalkolommen = this.aantalkolommen;
        raster.aantalrijen = this.aantalrijen;

        speler.stapgrootte = this.stapgrootte;
        speler.x = 0;
        speler.y = 4 * this.celGrootte; 
    }
}