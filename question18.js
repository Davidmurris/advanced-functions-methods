let counter ={
    count: 0,
    increase: function(){
        console.log(this.count++);
        
    }
}

counter.increase()
counter.increase()
counter.increase()