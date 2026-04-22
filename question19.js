let phone ={
    brand: 'samsung',
    price: 300000,
    result: function(){
        console.log(this.brand + ' costs ' + this.price);
        
    }
}

phone.result()