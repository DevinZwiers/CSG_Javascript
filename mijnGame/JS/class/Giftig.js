class Giftig {
    constructor() {
    this.x = floor(random(2,raster.aantalKolommen - 2))*raster.celGrootte;
    this.y = floor(random(2,raster.aantalRijen - 2))*raster.celGrootte;
    }

    
teken() {
    image(giftigPlaatje, this.x, this.y, raster.celGrootte, raster.celGrootte);
  }

  
}