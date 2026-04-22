let car = {
    brand: 'toyota',
    model: 'camry',
    class: function(){
        console.log(this.brand + ' ' + this.model);
        
    }

}

car.class()