let calculator ={
    value : 10,
    add: function(){
        console.log(this.value + 5);
        
    }
}

calculator.add()