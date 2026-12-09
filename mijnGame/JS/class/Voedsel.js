class Voedsel {
    constructor() {
    this.x = floor(random(0,raster.aantalKolommen))*raster.celGrootte;
    this.y = floor(random(0,raster.aantalRijen))*raster.celGrootte;
    }

   
teken() {
    image(voedselPlaatje, this.x, this.y, raster.celGrootte, raster.celGrootte);
   
  }
}