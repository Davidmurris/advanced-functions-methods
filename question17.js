let employee = {
    name : 'sarah',
    salary: 50000,
    result: function(){
        console.log(this.name + ' earns ' + this.salary);
        
    }
}

employee.result()